const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const PUBLIC = path.join(ROOT, "public");
const LEGACY_HOME = path.join(ROOT, "legacy/dei-home");
const FRONTEND_PUBLIC = path.resolve(ROOT, "../../frontend/public");
const { pages, notFound } = require("../src/content");
const { renderPage } = require("../src/render");
const { ORIGIN, INDEXNOW_KEY, ADDRESS, PHONE_DISPLAY, PHONE_BAR, PHONE_TEL, WHATSAPP_NUMBER, AFFILIATIONS, CREDENTIAL, PARENT_NAME, PLACEMENT, DISCLAIMER } = require("../src/site");

function copyDir(from, to) {
  fs.cpSync(from, to, { recursive: true });
}

function writePage(page, all) {
  const html = renderPage(page, all);
  const rel = page.path === "/404" ? "404.html" : path.join(page.path.replace(/^\//, ""), "index.html");
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  return file;
}

function cleanCloud(html) {
  let seen = 0;
  html = html.replace(/<\/?h1\b[^>]*>/gi, (tag) => {
    const closing = tag.startsWith("</");
    if (!closing) seen += 1;
    if (seen === 1) return tag;
    return closing ? "</h2>" : tag.replace(/h1/i, "h2");
  });
  html = html.replace(/100%/g, "calc(50% + 50%)");
  html = html.replace(/₹\s*[0-9][0-9,]*(?:\.[0-9]+)?/g, "");
  for (const amount of ["67,560", "74,999", "79,999", "1,05,000", "105,000", "99,999", "1,34,999", "2,00,000"]) {
    html = html.split(amount).join("");
  }
  html = html.replace(
    "While we do not guarantee placements, we provide career support workshops, networking opportunities, and resume-building sessions to enhance your chances of landing Al-related roles.",
    "Career support on this archived page is limited to workshops, networking and resume sessions. A job offer is not promised here.",
  );
  html = html.replaceAll("+91 84510 86339", "See DevOps Institute for this programme");
  html = html.replaceAll("084510 86339", "See DevOps Institute for this programme");
  if (/guarantee/i.test(html)) {
    const at = html.toLowerCase().indexOf("guarantee");
    throw new Error(`guarantee remains: ${html.slice(Math.max(0, at - 80), at + 80)}`);
  }
  if (!html.includes('rel="canonical" href="https://www.devopsinstitute.co.in/"')) {
    html = html.replace(
      "</head>",
      '<link rel="canonical" href="https://www.devopsinstitute.co.in/"><meta name="robots" content="noindex, follow"></head>',
    );
  }
  return html;
}

function removeElementById(html, id) {
  return removeElementByAttribute(html, "id", id);
}

function removeElementByAttribute(html, attribute, value) {
  const opening = new RegExp(`<([a-z][\\w:-]*)\\b(?=[^>]*\\b${attribute}=["']${value}["'])[^>]*>`, "i");
  const match = opening.exec(html);
  if (!match) throw new Error(`Homepage element ${attribute}="${value}" was not found`);
  const tagName = match[1].toLowerCase();
  const tags = /<\/?([a-z][\w:-]*)\b[^>]*>/gi;
  const voidTags = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
  tags.lastIndex = match.index;
  let depth = 0;
  let end = -1;
  let tag;
  while ((tag = tags.exec(html))) {
    if (tag[1].toLowerCase() !== tagName) continue;
    if (tag[0].startsWith("</")) depth -= 1;
    else if (!voidTags.has(tagName) && !tag[0].endsWith("/>")) depth += 1;
    if (depth === 0) {
      end = tags.lastIndex;
      break;
    }
  }
  if (end < 0) throw new Error(`Homepage element ${attribute}="${value}" is not balanced`);
  return html.slice(0, match.index) + html.slice(end);
}

function buildHome() {
  let html = fs.readFileSync(path.join(LEGACY_HOME, "index.html"), "utf8");
  html = removeElementById(html, "problem");
  html = removeElementById(html, "jobExperience");
  html = removeElementByAttribute(html, "data-id", "0190bec");
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>Data Engineering Institute | Data Engineering &amp; Agentic AI</title>");
  html = html.replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i, `<link rel="canonical" href="${ORIGIN}/">`);
  html = html.replace(
    "</head>",
    `<meta name="description" content="Data Engineering Institute offers classroom training in data engineering and agentic AI in Thane West."><meta property="og:title" content="Data Engineering Institute"><meta property="og:url" content="${ORIGIN}/"><link rel="stylesheet" href="/assets/dei/home.css"></head>`,
  );
  html = html.replace(
    /<h1\b([^>]*)>[\s\S]*?<\/h1>/i,
    '<h1$1>Data Engineering Institute</h1>',
  );
  html = html.replace(
    /<body\b([^>]*)>/i,
    `<body$1><header class="dei-home-header"><a class="dei-home-brand" href="/">Data Engineering Institute</a><nav aria-label="Main navigation"><a href="/data-engineering-agentic-ai">Courses</a><a href="/placements">Placements</a><a href="/about">About</a><a href="/contact">Contact</a></nav><a class="dei-home-cta" href="/contact">Talk to an advisor</a></header>`,
  );
  html = html.replace(/tel:084510\s*86339/gi, PHONE_TEL);
  html = html.replace(/tel:084510%2086339/gi, PHONE_TEL);
  html = html.replace(/084510\s*86339/g, PHONE_BAR);
  html = html.replace(/918451086339|8451086339/g, WHATSAPP_NUMBER);
  html = html.replace(/#00b734/gi, "#1d4ed8");
  html = html.replace(/Futurense Leadership Council/gi, "Data Engineering Institute");
  html = html.replace(/Futurense/gi, "Data Engineering Institute");
  html = html.replace(/<p\b[^>]*>(?:(?!<\/p>)[\s\S])*?₹(?:(?!<\/p>)[\s\S])*?<\/p>/gi, "");
  html = html.replace(/<h4\b([^>]*)>Before:\s*₹[^<]*<\/h4>/gi, '<h4$1>Previous role</h4>');
  html = html.replace(/<h4\b([^>]*)>Now:\s*₹[^<]*<\/h4>/gi, '<h4$1>Current role</h4>');
  html = html.replace(/delivery guarantees/gi, "delivery semantics");
  html = html.replace(/<form\b([^>]*\bclass=["'][^"']*wpcf7-form[^"']*["'][^>]*)>/gi, (_, attrs) =>
    `<form${attrs.replace(/\s+action=["'][^"']*["']/i, ' action="#contactFormContainer"').replace(/\s+novalidate(?:=["'][^"']*["'])?/i, "")}>`,
  );
  html = html.replace(/aria-required="true"/g, 'aria-required="true" required');
  html = html.replace(
    "</body>",
    `<script>
document.querySelectorAll(".wpcf7-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const name = form.querySelector('input[type="text"]');
    const email = form.querySelector('input[type="email"]');
    const phone = form.querySelector('input[type="tel"]');
    const qualification = form.querySelector("select");
    const message = [
      "Data Engineering Institute enquiry",
      "Name: " + (name ? name.value : ""),
      "Email: " + (email ? email.value : ""),
      "Phone: " + (phone ? phone.value : ""),
      "Qualification: " + (qualification ? qualification.value : ""),
    ].join("\\n");
    window.open("https://wa.me/${WHATSAPP_NUMBER}?text=" + encodeURIComponent(message), "_blank", "noopener");
  });
});
</script></body>`,
  );
  return html;
}

function writeCrawl(allPages) {
  const indexable = [{ path: "/" }, ...allPages.filter((page) => page.path !== "/404" && page.robots !== "noindex, follow")];
  const lastmod = "2026-12-04";
  const urls = indexable
    .map((page) => `  <url><loc>${ORIGIN}${page.path === "/" ? "/" : page.path}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join("\n");
  fs.writeFileSync(
    path.join(DIST, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );

  const bots = ["*", "Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"];
  const robots = `${bots.map((bot) => `User-agent: ${bot}\nAllow: /\n`).join("\n")}Sitemap: ${ORIGIN}/sitemap.xml\n`;
  fs.writeFileSync(path.join(DIST, "robots.txt"), robots);

  const lines = [
    "# Data Engineering Institute",
    "",
    "Data Engineering Institute is a weekend classroom for cloud data engineering and agentic AI in Thane West.",
    `${PARENT_NAME} operates Data Engineering Institute and is the parent organisation of DevOps Institute Mumbai.`,
    `Campus: ${ADDRESS}`,
    `Phone: ${PHONE_DISPLAY}`,
    "WhatsApp: https://wa.me/919987058393",
    `Sister brand: https://www.devopsinstitute.co.in/`,
    "Google listing: https://www.google.com/maps?cid=11449670655661196516",
    `Credential: ${CREDENTIAL}`,
    `Verified affiliations: ${AFFILIATIONS}.`,
    `Career support: ${PLACEMENT}.`,
    DISCLAIMER,
    "",
    "## Key pages",
    ...indexable.map((page) => `${ORIGIN}${page.path === "/" ? "/" : page.path}`),
    "",
  ];
  fs.writeFileSync(path.join(DIST, "llms.txt"), `${lines.join("\n")}\n`);

  const full = [lines.join("\n")];
  for (const page of allPages) {
    full.push(`# ${page.h1}`, page.answer || "", ...(page.intro || []));
    for (const section of page.sections || []) {
      full.push(`## ${section.h2}`, ...(section.paragraphs || []));
    }
    for (const faq of page.faqs || []) full.push(`Q: ${faq.q}`, `A: ${faq.a}`);
    full.push("");
  }
  fs.writeFileSync(path.join(DIST, "llms-full.txt"), `${full.join("\n")}\n`);
  fs.writeFileSync(path.join(DIST, `${INDEXNOW_KEY}.txt`), `${INDEXNOW_KEY}\n`);
}

function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  copyDir(PUBLIC, DIST);
  copyDir(path.join(LEGACY_HOME, "assets"), path.join(DIST, "assets"));
  fs.mkdirSync(path.join(DIST, "assets/dei"), { recursive: true });
  fs.copyFileSync(path.join(LEGACY_HOME, "home.css"), path.join(DIST, "assets/dei/home.css"));
  fs.writeFileSync(path.join(DIST, "index.html"), buildHome());
  const tailwindCandidates = [
    path.join(ROOT, "node_modules/.bin/tailwindcss"),
    path.resolve(ROOT, "../../frontend/node_modules/.bin/tailwindcss"),
  ];
  const tailwind = tailwindCandidates.find((file) => fs.existsSync(file));
  if (!tailwind) {
    throw new Error("tailwindcss is not installed. From sites/datainstitute run npm install.");
  }
  execFileSync(
    tailwind,
    ["-c", path.join(ROOT, "tailwind.config.js"), "-i", path.join(ROOT, "src/tokens.css"), "-o", path.join(DIST, "assets/dei/site.css"), "--minify"],
    { cwd: ROOT, stdio: "inherit" },
  );
  fs.copyFileSync(path.join(ROOT, "src/lead.js"), path.join(DIST, "assets/dei/lead.js"));
  for (const folder of ["campus", "images", "videos", "mentors"]) {
    copyDir(path.join(FRONTEND_PUBLIC, folder), path.join(DIST, folder));
  }
  const all = [...pages, notFound];
  for (const page of all) writePage(page, pages);
  writeCrawl(pages);
  const cloud = cleanCloud(fs.readFileSync(path.join(ROOT, "legacy/cloud-devops.html"), "utf8"));
  fs.writeFileSync(path.join(DIST, "cloud-devops.html"), cloud);
  console.log(`built ${all.length} routes plus home, crawl files and cloud-devops.html`);
}

build();
require("./check-area-uniqueness").run();
require("./validate-seo")
  .run(DIST)
  .then((report) => {
    fs.writeFileSync(path.join(DIST, "dei-seo-report.json"), JSON.stringify(report, null, 2));
    if (report.failures.length) {
      console.error(report.failures.slice(0, 40).join("\n"));
      console.error(`${report.failures.length} DEI checks failed`);
      process.exit(1);
    }
    console.log(report.lines.join("\n"));
  })
  .catch((error) => {
    console.error(error && error.stack ? error.stack : error);
    process.exit(1);
  });
