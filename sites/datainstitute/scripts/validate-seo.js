const fs = require("fs");
const path = require("path");
const { pages, notFound } = require("../src/content");
const { MENTORS } = require("../src/mentors");
const { DEI_HIRING_PARTNERS } = require("../src/alumni");
const {
  ORIGIN,
  ADDRESS,
  PHONE_SCHEMA,
  PARENT_NAME,
  GBP_URL,
  SISTER_URL,
  CREDENTIAL,
  INDEXNOW_KEY,
  leadMessage,
} = require("../src/site");

const BANNED = /guarantee|guaranteed|100%|99,999|1,34,999|2,00,000|67,560|74,999|1\.25 lakh|1\.25L|084510|8451086339|84510|Futurense|TODO|₹|\[EMI_TBD\]/i;
const HOME_FILES = ["assets/js/homepage.js", "assets/css/homepage.css"];

function decode(value) {
  return String(value)
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"');
}

function visible(html) {
  return decode(html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
}

function words(value) {
  return String(value || "").trim().split(/\s+/).filter(Boolean).length;
}

function walk(node, fn) {
  if (Array.isArray(node)) {
    node.forEach((item) => walk(item, fn));
    return;
  }
  if (!node || typeof node !== "object") return;
  fn(node);
  for (const value of Object.values(node)) walk(value, fn);
}

function typesOf(node) {
  const value = node["@type"];
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function jsonBlocks(html) {
  return [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((match) => JSON.parse(match[1]));
}

function flatten(blocks) {
  const nodes = [];
  for (const block of blocks) {
    if (block["@graph"]) nodes.push(...block["@graph"]);
    else nodes.push(block);
  }
  return nodes;
}

function fileFor(dir, page) {
  if (page.path === "/404") return path.join(dir, "404.html");
  return path.join(dir, page.path.replace(/^\//, ""), "index.html");
}

function homeExceptions(dir) {
  const lines = [];
  for (const rel of HOME_FILES) {
    const file = path.join(dir, rel);
    if (!fs.existsSync(file)) {
      lines.push(`home ${rel}: missing`);
      continue;
    }
    const text = fs.readFileSync(file, "utf8");
    const hits = text.match(new RegExp(BANNED, "gi")) || [];
    lines.push(hits.length ? `home ${rel}: ${hits.length} excluded match(es): ${[...new Set(hits)].join(", ")}` : `home ${rel}: no excluded matches`);
  }
  return lines;
}

async function compareLive(failures, lines) {
  const targets = [
    ["https://www.datainstitute.in/assets/js/homepage.js", path.resolve(__dirname, "../public/assets/js/homepage.js")],
    ["https://www.datainstitute.in/assets/css/homepage.css", path.resolve(__dirname, "../public/assets/css/homepage.css")],
  ];
  for (const [url, file] of targets) {
    const res = await fetch(url, { redirect: "follow" });
    if (!res.ok) throw new Error(`${url} returned ${res.status}`);
    const live = Buffer.from(await res.arrayBuffer());
    const ours = fs.readFileSync(file);
    if (url.endsWith("/assets/js/homepage.js")) {
      const normalizeDevopsLinks = (value) =>
        Buffer.from(value.toString("utf8")
          .replace('mentors:lE,href:"https://www.devopsinstitute.co.in/"', 'mentors:lE,href:"cloud-devops.html"')
          .replace(
            'href:"https://www.devopsinstitute.co.in/",className:"hover:text-foreground transition-colors",children:"Website"',
            'href:"cloud-devops.html",className:"hover:text-foreground transition-colors",children:"Website"',
          ));
      const homeJs = ours.toString("utf8");
      const linkCount = homeJs.split('href:"https://www.devopsinstitute.co.in/"').length - 1;
      if (linkCount !== 2 || homeJs.includes('href:"cloud-devops.html"')) {
        failures.push("homepage DevOps links must point directly to DevOps Institute");
      }
      if (!normalizeDevopsLinks(live).equals(normalizeDevopsLinks(ours))) {
        failures.push(`home diff is not zero for ${url} apart from approved DevOps links`);
      } else {
        lines.push(`PASS home asset matches live except approved DevOps links ${url}`);
      }
      continue;
    }
    if (!live.equals(ours)) failures.push(`home diff is not zero for ${url}`);
    else lines.push(`PASS home diff zero ${url}`);
  }
}

function checkSocialProof(html, pagePath, failures) {
  const hero = html.match(/<section class="hero-grid\b[\s\S]*?<\/section>/);
  const socialMarker = html.indexOf('id="dei-partnership-certification"');
  const socialStart = socialMarker < 0 ? -1 : html.lastIndexOf("<section", socialMarker);
  const contentStart = html.indexOf('<div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">');
  if (!hero || socialStart < hero.index + hero[0].length || contentStart < 0 || socialStart > contentStart) {
    failures.push(`${pagePath} affiliations and hiring partners must appear after the hero and above page content`);
  }
  if (/\b22\s+(?:Google\s+)?reviews\b|\bfrom\s+22\b/i.test(html)) {
    failures.push(`${pagePath} still mentions the removed Google review count`);
  }
  const sections = ["dei-partnership-certification"];
  const sectionHtml = [];
  for (const section of sections) {
    const match = html.match(new RegExp(`<section[^>]*data-testid="${section}"[\\s\\S]*?<\\/section>`));
    if (!match) failures.push(`${pagePath} missing ${section}`);
    else sectionHtml.push(match[0]);
  }
  for (const [partner] of DEI_HIRING_PARTNERS) {
    if (!html.includes(partner)) failures.push(`${pagePath} missing DEI hiring partner ${partner}`);
  }
  if (!html.includes("dei-partner-marquee-track")) failures.push(`${pagePath} missing the hiring-partner marquee`);
  if (!html.includes("4.8 stars")) failures.push(`${pagePath} missing DEI's 4.8-star Google rating`);
  if (!html.includes(GBP_URL.replace(/&/g, "&amp;"))) failures.push(`${pagePath} missing the DEI Google listing link`);
  for (const section of ["dei-learner-stories", "dei-success-stories", "dei-verified-outcomes"]) {
    if (html.includes(`data-testid="${section}"`)) {
      failures.push(`${pagePath} still contains removed social-proof section ${section}`);
    }
  }
  if (/Hear From\s*Our Alumni|Our Success Stories|DEI Google Reviews &amp; Outcomes/i.test(visible(html))) {
    failures.push(`${pagePath} still contains a removed alumni or review section`);
  }
  if (/DevOps Institute|sister brand|dei-sister/i.test(sectionHtml.join(" "))) {
    failures.push(`${pagePath} DEI social proof contains sister-brand content`);
  }
}

function checkHome(dir, failures, lines) {
  const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  if (!html.includes("<title>Data Engineering Institute |")) failures.push("root title is not the DEI homepage");
  for (const id of ["flc", "curriculum", "careerPath"]) {
    if (html.includes(`id="${id}"`)) failures.push(`root still contains removed social-proof section ${id}`);
  }
  if (!html.includes(`rel="canonical" href="${ORIGIN}/"`)) failures.push("root canonical is not the DEI homepage");
  if (!/<h1\b[^>]*>Data Engineering Institute<\/h1>/i.test(html)) failures.push("root h1 is not Data Engineering Institute");
  if (/Choose Your Learning Path/i.test(html)) failures.push("root still contains the programme chooser");
  if (!html.includes('href="/assets/dei/site.css"')) failures.push("root missing the shared DEI stylesheet");
  if (!html.includes('href="/assets/dei/social.css"')) failures.push("root missing shared social proof stylesheet");
  if (!html.includes("hero-grid")) failures.push("root is not using the shared course-page hero layout");
  if (html.includes("dei-home-modern-hero") || html.includes('href="/assets/dei/home.css"')) {
    failures.push("root still uses the abandoned custom homepage layout");
  }
  if ((html.match(/<form\b/gi) || []).length !== 1) failures.push("root does not have exactly one shared lead form");
  if (!html.includes('href="/data-engineering-agentic-ai"')) failures.push("root missing the shared course navigation");
  if (html.includes("Cloud-Native AI Is Now the Default")) failures.push("root still contains the unwanted AI carousel");
  if (html.includes("Read on LinkedIn")) failures.push("root still contains the broken alumni carousel");
  for (const section of [
    "Data Engineering &amp; Agentic AI curriculum",
    "How the programme is taught",
    "Who is this programme for?",
    "Your learning journey",
    "Career readiness support",
  ]) {
    if (!html.includes(section)) failures.push(`root missing restored homepage content: ${section}`);
  }
  const socialProofPosition = html.indexOf('id="dei-partnership-certification"');
  const curriculumPosition = html.indexOf("Data Engineering &amp; Agentic AI curriculum");
  if (socialProofPosition < 0 || curriculumPosition < 0 || socialProofPosition > curriculumPosition) {
    failures.push("root affiliations and hiring partners must appear above homepage content");
  }
  for (const image of [
    "IMG20250628123012-scaled.jpg",
    "IMG20250628120612-scaled.jpg",
  ]) {
    if (!html.includes(image)) failures.push(`root missing DEI classroom image ${image}`);
  }
  if (!html.includes("No cohort-level placement or salary outcome figures are included on this page")) {
    failures.push("root does not make the lack of cohort outcome figures clear");
  }
  const socialCss = fs.readFileSync(path.join(dir, "assets/dei/social.css"), "utf8");
  if (!socialCss.includes("dei-partner-scroll") || !socialCss.includes("prefers-reduced-motion:reduce")) {
    failures.push("hiring-partner marquee is missing its motion and reduced-motion styles");
  }
  if (BANNED.test(visible(html))) failures.push("root visible copy contains a banned claim or legacy contact detail");
  if (html.includes("https://iit-ihub.org/data-engineering/")) failures.push("root contains the old canonical URL");
  checkSocialProof(html, "/", failures);
  lines.push("PASS root uses the shared Data Engineering Institute page layout");
}

function checkConfig(failures, lines) {
  const config = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../vercel.json"), "utf8"));
  const blob = JSON.stringify(config);
  const needed = [
    "https://www.datainstitute.in/:path*",
    "https://www.datainstitute.in/",
    "/data-engineering-agentic-ai",
    "datainstitute.in",
    "x-forwarded-proto",
    "text/plain",
  ];
  for (const item of needed) {
    if (!blob.includes(item)) failures.push(`vercel.json missing ${item}`);
  }
  const htmlRule = config.redirects.find((rule) => rule.source === "/data-engineering-agentic-ai.html");
  if (!htmlRule || htmlRule.permanent !== true) failures.push("html extension redirect is not permanent");
  lines.push("PASS redirect config in vercel.json");
}

function checkCrawl(dir, failures) {
  const robots = fs.readFileSync(path.join(dir, "robots.txt"), "utf8");
  for (const bot of ["*", "Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
    if (!robots.includes(`User-agent: ${bot}`) || !robots.includes("Allow: /")) failures.push(`robots missing allow for ${bot}`);
  }
  if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) failures.push("robots missing sitemap");
  const sitemap = fs.readFileSync(path.join(dir, "sitemap.xml"), "utf8");
  if (!sitemap.includes(`${ORIGIN}/`)) failures.push("sitemap missing home");
  for (const page of pages) {
    if (!sitemap.includes(`${ORIGIN}${page.path}`)) failures.push(`sitemap missing ${page.path}`);
  }
  if (sitemap.includes("/404") || sitemap.includes("cloud-devops")) failures.push("sitemap lists a non-canonical URL");
  const llms = fs.readFileSync(path.join(dir, "llms.txt"), "utf8");
  for (const snippet of [PARENT_NAME, ADDRESS, PHONE_SCHEMA.replace(/-/g, " ").includes("99870") ? "+91 99870 58393" : PHONE_SCHEMA, "IIT Patna Vishlesan iHub", "NASSCOM", "IBM", "MeitY", "Microsoft", `${ORIGIN}/data-engineering-agentic-ai`, `${ORIGIN}/contact`]) {
    if (!llms.includes(snippet)) failures.push(`llms.txt missing ${snippet}`);
  }
  if (BANNED.test(llms) || BANNED.test(robots)) failures.push("crawl file contains a banned string");
  const keyFile = path.join(dir, `${INDEXNOW_KEY}.txt`);
  if (!fs.existsSync(keyFile) || !fs.readFileSync(keyFile, "utf8").includes(INDEXNOW_KEY)) failures.push("IndexNow key file missing");
}

function checkSchema(page, html, failures) {
  let blocks = [];
  try {
    blocks = jsonBlocks(html);
  } catch (error) {
    failures.push(`${page.path} JSON-LD parse failed: ${error.message}`);
    return;
  }
  const nodes = flatten(blocks);
  const types = new Set(nodes.flatMap(typesOf));
  const joined = JSON.stringify(nodes);
  if (page.kind === "course" || page.kind === "locality") {
    for (const type of ["Course", "FAQPage", "EducationalOrganization", "LocalBusiness", "Person"]) {
      if (!types.has(type)) failures.push(`${page.path} schema missing ${type}`);
    }
    const course = nodes.find((node) => typesOf(node).includes("Course"));
    if (course) {
      const blob = JSON.stringify(course);
      if (!blob.includes("P6M") || !blob.includes("onsite")) failures.push(`${page.path} course schema missing P6M onsite`);
      if (!blob.includes(CREDENTIAL)) failures.push(`${page.path} course schema missing credential`);
      if (/price|priceCurrency/i.test(blob)) failures.push(`${page.path} course schema has a price`);
    }
  }
  if (page.kind === "guide") {
    if (!types.has("FAQPage")) failures.push(`${page.path} schema missing FAQPage`);
    if (!types.has("EducationalOrganization")) failures.push(`${page.path} schema missing organization`);
  }
  if (page.mentors !== false && !types.has("Person")) failures.push(`${page.path} schema missing Person`);
  if ((page.faqs || []).length && !types.has("FAQPage")) failures.push(`${page.path} schema missing FAQPage`);
  let sawParent = false;
  let sawPhone = false;
  walk(nodes, (node) => {
    if (node.telephone) {
      sawPhone = true;
      if (node.telephone !== PHONE_SCHEMA) failures.push(`${page.path} telephone ${node.telephone}`);
    }
    if (node.parentOrganization && node.parentOrganization.name === PARENT_NAME) sawParent = true;
    if (typesOf(node).includes("AggregateRating") || typesOf(node).includes("Review")) {
      failures.push(`${page.path} has self-serving rating schema`);
    }
  });
  if (!sawParent) failures.push(`${page.path} missing parentOrganization ${PARENT_NAME}`);
  if (!sawPhone) failures.push(`${page.path} missing telephone`);
  if (joined.includes("084510") || joined.includes("84510")) failures.push(`${page.path} schema has the DevOps phone`);
  const org = nodes.find((node) => typesOf(node).includes("EducationalOrganization"));
  if (!org || org.name !== "Data Engineering Institute") failures.push(`${page.path} organization name mismatch`);
  if (!org || !JSON.stringify(org.address || {}).includes(ADDRESS)) failures.push(`${page.path} schema address mismatch`);
  const same = org && org.sameAs ? org.sameAs : [];
  if (!same.includes(GBP_URL) || !same.includes(SISTER_URL)) failures.push(`${page.path} sameAs missing listing or sister brand`);
  const text = visible(html);
  const faq = nodes.find((node) => typesOf(node).includes("FAQPage"));
  if (faq) {
    for (const entity of faq.mainEntity || []) {
      if (!text.includes(entity.name)) failures.push(`${page.path} FAQ question not visible: ${entity.name}`);
      const answer = entity.acceptedAnswer && entity.acceptedAnswer.text;
      if (answer && !text.includes(answer)) failures.push(`${page.path} FAQ answer not visible: ${entity.name}`);
    }
  }
}

function checkPage(dir, page, failures) {
  const file = fileFor(dir, page);
  if (!fs.existsSync(file)) {
    failures.push(`missing ${page.path}`);
    return;
  }
  const html = fs.readFileSync(file, "utf8");
  if (page.path !== "/") {
    const banned = html.match(new RegExp(BANNED, "gi"));
    if (banned) failures.push(`${page.path} banned: ${[...new Set(banned)].join(", ")}`);
  }
  if (html.includes("gbp-5")) failures.push(`${page.path} uses the door photo`);
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1s.length !== 1) failures.push(`${page.path} has ${h1s.length} h1 tags`);
  else if (decode(h1s[0][1].replace(/<[^>]+>/g, "")).trim() !== page.h1) failures.push(`${page.path} h1 text mismatch`);
  const canonical = (html.match(/<link[^>]*rel=["']canonical["'][^>]*>/i) || [""])[0];
  const expected = `${ORIGIN}${page.path}`;
  if (!canonical.includes(`href="${expected}"`)) failures.push(`${page.path} canonical mismatch`);
  const title = decode((html.match(/<title>([^<]*)<\/title>/i) || [])[1] || "");
  if (title !== page.title) failures.push(`${page.path} title mismatch`);
  if (page.path !== "/404") {
    for (const label of ["Apply Now", "Book Free Demo", "Download Syllabus"]) {
      if (!html.includes(label)) failures.push(`${page.path} missing ${label}`);
    }
    const message = leadMessage(page);
    if (!html.includes(message)) failures.push(`${page.path} missing lead message`);
    if (!html.includes("https://wa.me/919987058393?text=")) failures.push(`${page.path} missing WhatsApp link`);
    if (!html.includes(">Name <") && !html.includes(">Name<")) failures.push(`${page.path} modal missing Name`);
    if (!html.includes("Current Role")) failures.push(`${page.path} modal missing Current Role`);
    if (!html.includes(">Track <") && !html.includes(">Track<")) failures.push(`${page.path} modal missing Track`);
  }
  const needsAnswer = page.kind === "course" || page.kind === "locality" || page.kind === "guide";
  if (needsAnswer) {
    const direct = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>\s*<p\b[^>]*data-direct-answer[^>]*>([^<]*)<\/p>/);
    if (!direct) failures.push(`${page.path} summary is not directly below the h1`);
    else {
      const count = words(decode(direct[1]));
      if (count < 40 || count > 60) failures.push(`${page.path} summary is ${count} words`);
    }
    if (!/<table\b/i.test(html)) failures.push(`${page.path} missing a table`);
    if (!html.includes("Last updated: December 2026")) failures.push(`${page.path} missing last updated line`);
  }
  checkSocialProof(html, page.path, failures);
  checkSchema(page, html, failures);
  if (words(visible(html)) < 120) failures.push(`${page.path} body is thin`);
}

function checkCloud(dir, failures) {
  const html = fs.readFileSync(path.join(dir, "cloud-devops.html"), "utf8");
  const h1s = html.match(/<h1\b/gi) || [];
  if (h1s.length !== 1) failures.push(`cloud-devops.html has ${h1s.length} h1 tags`);
  if (!html.includes('href="https://www.devopsinstitute.co.in/"')) failures.push("cloud-devops canonical missing");
  const banned = html.match(new RegExp(BANNED, "gi"));
  if (banned) failures.push(`cloud-devops banned: ${[...new Set(banned)].join(", ")}`);
}

function checkPeople(failures) {
  const mentorSrc = fs.readFileSync(path.resolve(__dirname, "../../../frontend/src/data/mentors.js"), "utf8");
  for (const mentor of MENTORS) {
    if (!mentorSrc.includes(mentor.name) || !mentorSrc.includes(mentor.linkedin) || !mentorSrc.includes(mentor.jobTitle)) {
      failures.push(`mentor drifted from DevOps source: ${mentor.name}`);
    }
  }
}

async function run(dir) {
  const failures = [];
  const lines = [];
  checkHome(dir, failures, lines);
  checkConfig(failures, lines);
  checkCrawl(dir, failures);
  checkPeople(failures);
  const descriptions = new Set();
  for (const page of [...pages, notFound]) {
    checkPage(dir, page, failures);
    if (descriptions.has(page.description)) failures.push(`duplicate description ${page.path}`);
    descriptions.add(page.description);
    if (page.title.length > 60) failures.push(`${page.path} title length ${page.title.length}`);
    if (page.description.length < 40 || page.description.length > 155) failures.push(`${page.path} description length ${page.description.length}`);
  }
  checkCloud(dir, failures);
  lines.push(...homeExceptions(dir));
  if (!failures.length) lines.push("PASS built-html grep, answer-first, schema, labels and leads");
  try {
    await compareLive(failures, lines);
  } catch (error) {
    failures.push(`home live compare failed: ${error.message}`);
  }
  if (!failures.some((item) => item.startsWith("home diff") || item.startsWith("home live"))) {
    lines.push("PASS legacy chooser assets match live");
  }
  return { failures, lines };
}

if (require.main === module) {
  const dir = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, "../dist");
  run(dir)
    .then((report) => {
      console.log(report.lines.join("\n"));
      if (report.failures.length) {
        console.error(report.failures.join("\n"));
        process.exit(1);
      }
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

module.exports = { run };
