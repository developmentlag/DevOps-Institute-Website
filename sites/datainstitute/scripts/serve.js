const fs = require("fs");
const http = require("http");
const path = require("path");
const config = require("../vercel.json");

const DIST = path.resolve(__dirname, "../dist");
const PORT = Number(process.env.PORT || 4173);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".ico": "image/x-icon",
};

function matchSource(source, pathname) {
  if (source === "/:path*") return pathname.replace(/^\//, "");
  if (source === pathname) return "";
  return null;
}

function matches(rule, req, pathname) {
  const captured = matchSource(rule.source, pathname);
  if (captured == null) return null;
  const host = String(req.headers.host || "").split(":")[0].toLowerCase();
  const proto = String(req.headers["x-forwarded-proto"] || "").toLowerCase();
  for (const cond of rule.has || []) {
    if (cond.type === "host" && host !== String(cond.value).toLowerCase()) return null;
    if (cond.type === "header" && String(req.headers[String(cond.key).toLowerCase()] || "").toLowerCase() !== String(cond.value).toLowerCase()) return null;
  }
  return rule.destination.replace(":path*", captured);
}

function redirectFor(req, pathname) {
  for (const rule of config.redirects) {
    const location = matches(rule, req, pathname);
    if (location != null && (rule.source !== "/:path*" || matchSource(rule.source, pathname) != null)) {
      if (rule.source === pathname || rule.source === "/:path*") return location;
    }
  }
  return null;
}

function resolveFile(pathname) {
  const decoded = decodeURIComponent(pathname);
  const raw = path.normalize(path.join(DIST, decoded));
  if (!raw.startsWith(DIST)) return null;
  if (fs.existsSync(raw) && fs.statSync(raw).isFile()) return raw;
  const index = path.join(raw, "index.html");
  if (fs.existsSync(index)) return index;
  return null;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  const location = redirectFor(req, url.pathname);
  if (location) {
    res.writeHead(301, { Location: location, "Content-Length": "0" });
    res.end();
    return;
  }
  const file = resolveFile(url.pathname);
  if (!file) {
    const body = fs.readFileSync(path.join(DIST, "404.html"));
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    if (req.method === "HEAD") res.end();
    else res.end(body);
    return;
  }
  const type = TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
  res.writeHead(200, { "Content-Type": type });
  if (req.method === "HEAD") res.end();
  else fs.createReadStream(file).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`DEI site listening on http://127.0.0.1:${PORT}`);
});
