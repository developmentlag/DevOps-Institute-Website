/**
 * Post-deploy IndexNow ping for www.datainstitute.in.
 * Run only after the new URLs are live:
 *   node scripts/indexnow.js
 */
const fs = require("fs");
const path = require("path");
const { INDEXNOW_KEY, ORIGIN } = require("../src/site");

const HOST = "www.datainstitute.in";
const ENDPOINT = "https://api.indexnow.org/indexnow";

async function main() {
  const sitemapPath = path.resolve(__dirname, "../dist/sitemap.xml");
  if (!fs.existsSync(sitemapPath)) {
    console.error("dist/sitemap.xml is missing. Build first, and ping only after deploy.");
    process.exit(1);
  }
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (!urlList.length || urlList.some((url) => !url.startsWith(ORIGIN))) {
    console.error("sitemap URLs are missing or not on the DEI origin");
    process.exit(1);
  }
  const body = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: `${ORIGIN}/${INDEXNOW_KEY}.txt`,
    urlList,
  };
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  console.log(`IndexNow ${response.status} ${text}`);
  if (response.status !== 200 && response.status !== 202) process.exit(1);
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
