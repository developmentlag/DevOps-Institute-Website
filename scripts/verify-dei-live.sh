#!/usr/bin/env bash
# Curl checks for the Data Engineering Institute host.
# Usage: scripts/verify-dei-live.sh http://127.0.0.1:4173
#        scripts/verify-dei-live.sh https://www.datainstitute.in
set -u
BASE="${1:-}"
if [[ -z "$BASE" ]]; then
  echo "usage: $0 BASE_URL" >&2
  exit 2
fi
BASE="${BASE%/}"
PASS=0
FAIL=0
note() { printf '%s\n' "$1"; }
ok() { PASS=$((PASS + 1)); note "PASS  $1"; }
bad() { FAIL=$((FAIL + 1)); note "FAIL  $1"; }

wait_for_server() {
  local i
  for i in 1 2 3 4 5 6 7 8 9 10; do
    if curl -sf -o /dev/null --max-time 3 "$BASE/" ; then
      return 0
    fi
    sleep 0.4
  done
  return 1
}

status_of() { printf '%s' "$1" | tr -d '\r' | awk 'BEGIN{IGNORECASE=1} /^HTTP/{code=$2} END{print code}'; }
location_of() { printf '%s' "$1" | tr -d '\r' | awk 'BEGIN{IGNORECASE=1} /^Location:/{sub(/\r/,""); print $2}'; }
ctype_of() { printf '%s' "$1" | tr -d '\r' | awk 'BEGIN{IGNORECASE=1} /^Content-Type:/{sub(/^[^:]*:[[:space:]]*/,""); print; exit}'; }
is_permanent_redirect() { [[ "$1" == "301" || "$1" == "308" ]]; }

if ! wait_for_server; then
  bad "server did not respond at $BASE/"
  echo "SUMMARY pass=$PASS fail=$FAIL"
  exit 1
fi

HOST="${BASE#*://}"
HOST="${HOST%%/*}"
NAME="${HOST%%:*}"
PATH_SAMPLE="/data-engineering-agentic-ai"

if [[ "$NAME" == "127.0.0.1" || "$NAME" == "localhost" ]]; then
  HEADERS_APEX=(-sI -H "Host: datainstitute.in" "$BASE$PATH_SAMPLE")
  APEX="$(curl "${HEADERS_APEX[@]}")"
  APEX_CODE="$(status_of "$APEX")"
  APEX_LOC="$(location_of "$APEX")"
  note "curl -I -H 'Host: datainstitute.in' $BASE$PATH_SAMPLE -> $APEX_CODE $APEX_LOC"
  if is_permanent_redirect "$APEX_CODE" && [[ "$APEX_LOC" == "https://www.datainstitute.in/data-engineering-agentic-ai" ]]; then
    ok "apex to www permanent redirect preserves the path"
  else
    bad "apex to www permanent redirect preserves the path (got $APEX_CODE $APEX_LOC)"
  fi

  HTTP_HEADERS=(-sI -H "Host: www.datainstitute.in" -H "X-Forwarded-Proto: http" "$BASE$PATH_SAMPLE")
  HTTP_RES="$(curl "${HTTP_HEADERS[@]}")"
  HTTP_CODE="$(status_of "$HTTP_RES")"
  HTTP_LOC="$(location_of "$HTTP_RES")"
  note "curl -I -H 'Host: www.datainstitute.in' -H 'X-Forwarded-Proto: http' $BASE$PATH_SAMPLE -> $HTTP_CODE $HTTP_LOC"
  if is_permanent_redirect "$HTTP_CODE" && [[ "$HTTP_LOC" == "https://www.datainstitute.in/data-engineering-agentic-ai" ]]; then
    ok "http to https permanent redirect"
  else
    bad "http to https permanent redirect (got $HTTP_CODE $HTTP_LOC)"
  fi
else
  HTTP_URL="http://${HOST}${PATH_SAMPLE}"
  HTTP_RES="$(curl -sI --max-time 20 "$HTTP_URL")"
  HTTP_CODE="$(status_of "$HTTP_RES")"
  HTTP_LOC="$(location_of "$HTTP_RES")"
  note "curl -I $HTTP_URL -> $HTTP_CODE $HTTP_LOC"
  if is_permanent_redirect "$HTTP_CODE" && [[ "$HTTP_LOC" == https://* ]]; then
    ok "http to https permanent redirect"
  else
    bad "http to https permanent redirect (got $HTTP_CODE $HTTP_LOC)"
  fi
  if [[ "$NAME" == "www.datainstitute.in" || "$NAME" == "datainstitute.in" ]]; then
    APEX_RES="$(curl -sI --max-time 20 "https://datainstitute.in${PATH_SAMPLE}")"
    APEX_CODE="$(status_of "$APEX_RES")"
    APEX_LOC="$(location_of "$APEX_RES")"
    note "curl -I https://datainstitute.in${PATH_SAMPLE} -> $APEX_CODE $APEX_LOC"
    if is_permanent_redirect "$APEX_CODE" && [[ "$APEX_LOC" == "https://www.datainstitute.in/data-engineering-agentic-ai" ]]; then
      ok "apex to www permanent redirect preserves the path"
    else
      bad "apex to www permanent redirect preserves the path (got $APEX_CODE $APEX_LOC)"
    fi
  else
    note "SKIP apex DNS check; base host is $NAME and the apex domain is not attached"
    bad "apex to www permanent redirect preserves the path (domain not attached to this host)"
  fi
fi

HTML_RES="$(curl -sI "$BASE/data-engineering-agentic-ai.html")"
HTML_CODE="$(status_of "$HTML_RES")"
HTML_LOC="$(location_of "$HTML_RES")"
note "curl -I $BASE/data-engineering-agentic-ai.html -> $HTML_CODE $HTML_LOC"
if is_permanent_redirect "$HTML_CODE" && [[ "$HTML_LOC" == */data-engineering-agentic-ai ]]; then
  ok "/data-engineering-agentic-ai.html permanent redirect to the clean URL"
else
  bad "/data-engineering-agentic-ai.html permanent redirect to the clean URL (got $HTML_CODE $HTML_LOC)"
fi

MISS="$(curl -sI "$BASE/this-page-does-not-exist-dei")"
MISS_CODE="$(status_of "$MISS")"
note "curl -I $BASE/this-page-does-not-exist-dei -> $MISS_CODE"
if [[ "$MISS_CODE" == "404" ]]; then
  ok "unknown path returns HTTP 404"
else
  bad "unknown path returns HTTP 404 (got $MISS_CODE)"
fi

for FILE in robots.txt llms.txt; do
  RES="$(curl -sI "$BASE/$FILE")"
  CODE="$(status_of "$RES")"
  TYPE="$(ctype_of "$RES")"
  note "curl -I $BASE/$FILE -> $CODE ${TYPE}"
  if [[ "$CODE" == "200" && "$TYPE" == text/plain* ]]; then
    ok "$FILE served as text/plain"
  else
    bad "$FILE served as text/plain (got $CODE $TYPE)"
  fi
done

ROBOTS="$(curl -fsS "$BASE/robots.txt")"
ROBOTS_OK=1
for BOT in GPTBot OAI-SearchBot ChatGPT-User ClaudeBot PerplexityBot Google-Extended Googlebot Bingbot; do
  if ! printf '%s' "$ROBOTS" | grep -q "User-agent: $BOT" || ! printf '%s' "$ROBOTS" | grep -q "Allow: /"; then
    ROBOTS_OK=0
    bad "robots allows $BOT"
  fi
done
if [[ "$ROBOTS_OK" == "1" ]] && printf '%s' "$ROBOTS" | grep -q "Sitemap: https://www.datainstitute.in/sitemap.xml"; then
  ok "robots allows AI crawlers and lists the sitemap"
else
  [[ "$ROBOTS_OK" == "1" ]] && bad "robots sitemap line"
fi

HOME_SCRIPT="$(curl -fsS "$BASE/assets/js/homepage.js")"
DEVOPS_LINKS="$(printf '%s' "$HOME_SCRIPT" | grep -oF 'href:"https://www.devopsinstitute.co.in/"' | wc -l | tr -d ' ')"
if [[ "$DEVOPS_LINKS" == "2" ]] && ! printf '%s' "$HOME_SCRIPT" | grep -qF 'href:"cloud-devops.html"'; then
  ok "DevOps home links point directly to DevOps Institute"
else
  bad "DevOps home links point directly to DevOps Institute"
fi

CLOUD="$(curl -fsS "$BASE/cloud-devops.html")"
if printf '%s' "$CLOUD" | grep -q 'canonical" href="https://www.devopsinstitute.co.in/"' \
  && ! printf '%s' "$CLOUD" | grep -qi 'guarantee' \
  && ! printf '%s' "$CLOUD" | grep -q '₹'; then
  ok "cloud-devops.html canonical, no rupee, no guarantee"
else
  bad "cloud-devops.html canonical, no rupee, no guarantee"
fi

GOOGLEBOT='Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
ROUTES=(
  /data-engineering-agentic-ai
  /azure-data-engineering-course-mumbai
  /gcp-data-engineering-course-mumbai
  /aws-data-engineering-course-mumbai
  /databricks-snowflake-course-mumbai
  /agentic-ai-course-mumbai
  /data-engineering-course-thane
  /data-engineering-course-mumbai
  /data-engineering-course-navi-mumbai
  /mentors
  /placements
  /about
  /contact
  /blog/data-science-vs-data-engineering
)
TMP="$(mktemp -d)"
for ROUTE in "${ROUTES[@]}"; do
  FILE="$TMP${ROUTE}.html"
  mkdir -p "$(dirname "$FILE")"
  curl -fsS -A "$GOOGLEBOT" "$BASE$ROUTE" -o "$FILE"
  H1_COUNT="$(grep -o '<h1' "$FILE" | wc -l | tr -d ' ')"
  if [[ "$H1_COUNT" == "1" ]] && ! grep -q 'id="root"></div>' "$FILE" && [[ "$(wc -c < "$FILE")" -gt 4000 ]]; then
    ok "Googlebot $ROUTE has one h1 and body copy"
  else
    bad "Googlebot $ROUTE has one h1 and body copy (h1=$H1_COUNT bytes=$(wc -c < "$FILE"))"
  fi
done

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
if [[ -f "$ROOT/sites/datainstitute/public/index.html" ]]; then
  curl -fsS "$BASE/" -o "$TMP/home.html"
  if cmp -s "$TMP/home.html" "$ROOT/sites/datainstitute/public/index.html"; then
    ok "served home page matches the vendored live snapshot"
  else
    bad "served home page matches the vendored live snapshot"
  fi
fi

note "SUMMARY pass=$PASS fail=$FAIL"
rm -rf "$TMP"
if [[ "$FAIL" -gt 0 ]]; then
  exit 1
fi
