const {
  DEI_EMI,
  ORIGIN,
  NAME,
  ADDRESS,
  PHONE_DISPLAY,
  PHONE_TEL,
  GBP_URL,
  SISTER_URL,
  PARENT_LINE,
  SISTER_LABEL,
  PLACEMENT,
  DISCLAIMER,
  RATING_LINE,
  HOURS,
  AFFILIATIONS,
  CREDENTIAL,
  TRACKS,
  CHECKS,
  HIGHLIGHTS,
  leadMessage,
  leadHref,
} = require("./site");
const { MENTORS } = require("./mentors");
const { ALUMNI_REELS, ALUMNI_STORIES } = require("./alumni");
const { DEI_COHORT_OUTCOMES } = require("./deiCohortOutcomes");
const { buildGraph } = require("./schema");

const HERO = {
  src: "/campus/gbp/gbp-4.jpg",
  webp: "/campus/gbp/gbp-4.webp",
  width: 1080,
  height: 1350,
  alt: "Classroom batch photograph from sister brand DevOps Institute. Data Engineering Institute teaches at its Thane West campus.",
};

const GALLERY = ["gbp-1", "gbp-3", "gbp-6", "gbp-8", "gbp-2", "gbp-7", "gbp-9", "gbp-10"];

const RECOGNITIONS = [
  ["IIT Patna (Vishlesan iHub)", "/images/certifications/iit-patna-vishlesan.png", "IIT Patna Vishlesan iHub mark"],
  ["NASSCOM", "/images/certifications/nasscom.svg", "NASSCOM mark"],
  ["IBM", "/images/certifications/ibm.svg", "IBM mark"],
  ["Govt. of India (MeitY)", "/images/certifications/emblem-india.svg", "Government of India emblem"],
  ["IIT and Microsoft collaboration", "/images/certifications/microsoft.svg", "Microsoft mark"],
];

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function paragraphs(list) {
  return (list || []).map((text) => `<p>${esc(text)}</p>`).join("");
}

function table(tableData) {
  if (!tableData) return "";
  const head = tableData.headers.map((cell) => `<th scope="col">${esc(cell)}</th>`).join("");
  const body = tableData.rows
    .map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
    .join("");
  return `<table><caption>${esc(tableData.caption)}</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

function emiHtml() {
  if (DEI_EMI == null || DEI_EMI === "") return "";
  return `<p class="emi">${esc(DEI_EMI)}</p>`;
}

function actions(page) {
  const href = leadHref(page);
  const message = leadMessage(page);
  const button = (label, kind, extra) =>
    `<a class="btn ${extra}" data-lead="${kind}" data-message="${esc(message)}" href="${esc(href)}">${esc(label)}</a>`;
  return `<div class="actions">
    <a class="btn btn-call" href="${PHONE_TEL}">Call ${esc(PHONE_DISPLAY)}</a>
    <a class="btn btn-wa" href="${esc(href)}">WhatsApp</a>
    ${button("Book Free Demo", "demo", "btn-demo")}
    ${button("Apply Now", "apply", "btn-apply")}
    ${button("Download Syllabus", "syllabus", "btn-syllabus")}
  </div>`;
}

function checklist() {
  return `<ul class="checks">${CHECKS.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    <p class="disclaimer">${esc(DISCLAIMER)}</p>`;
}

function highlights() {
  return `<div class="stats">${HIGHLIGHTS.map((item) => {
    const inner = `<strong>${esc(item.value)}</strong><span>${esc(item.label)}</span>`;
    return item.href
      ? `<a class="stat" href="${esc(item.href)}">${inner}</a>`
      : `<div class="stat">${inner}</div>`;
  }).join("")}</div>
  <p class="rating-note"><a href="${esc(GBP_URL)}">${esc(RATING_LINE)}</a> on the Google listing.</p>`;
}

function mentors() {
  const cards = MENTORS.map((mentor) => {
    const where = mentor.employer ? mentor.employer : mentor.former || "";
    return `<article class="mentor-card${mentor.highlight ? " is-highlight" : ""}" id="${esc(mentor.slug)}">
      <img src="/mentors/${esc(mentor.slug)}.jpg" width="96" height="96" alt="">
      <div>
        <h3>${esc(mentor.name)}</h3>
        <p class="role">${esc(mentor.jobTitle)}${where ? ` · ${esc(where)}` : ""}${mentor.experience ? ` · ${esc(mentor.experience)}` : ""}</p>
        ${mentor.highlight ? `<p class="badge">Data and AI practitioner on the published profile</p>` : ""}
        <p>${esc(mentor.headline)}</p>
        <p>${esc(mentor.detail)}</p>
        <p><a href="${esc(mentor.linkedin)}">LinkedIn profile</a></p>
      </div>
    </article>`;
  }).join("");
  return `<section class="block" id="mentors"><h2>Mentors from sister brand DevOps Institute</h2>
    <p>Names, titles and LinkedIn URLs are the verified DevOps Institute profiles. Highlighted cards are the data-platform and AI practitioners. Roles are shown honestly and are not data engineering outcomes.</p>
    <div class="mentor-grid">${cards}</div></section>`;
}

function alumni() {
  const videos = ALUMNI_REELS.map((reel) => `<figure class="alumni-video">
      <video controls preload="metadata" poster="${esc(reel.poster)}" width="360" height="640">
        <source src="${esc(reel.src)}" type="video/mp4">
      </video>
      <figcaption>
        <strong>${esc(reel.title)}</strong>
        <span class="role">${esc(reel.role)}</span>
        <span class="sister-label">${esc(SISTER_LABEL)}</span>
        ${reel.linkedin ? `<a href="${esc(reel.linkedin)}">LinkedIn</a>` : ""}
        <a href="${esc(reel.url)}">Video source</a>
      </figcaption>
    </figure>`).join("");
  const cards = ALUMNI_STORIES.map((story) => `<article class="alumni-card">
      <img src="${esc(story.photo)}" width="96" height="96" alt="">
      <h3>${esc(story.name)}</h3>
      <p class="role">${esc(story.role)} · ${esc(story.company)}</p>
      <p class="sister-label">${esc(SISTER_LABEL)}</p>
      <p>Cloud, DevOps or SRE outcome from the sister brand, not a data engineering placement.</p>
      <a href="${esc(story.linkedin)}">LinkedIn profile</a>
    </article>`).join("");
  return `<section class="block" id="alumni">
      <h2>${esc(SISTER_LABEL)}</h2>
      <p>These videos and cards keep the person's actual Cloud, DevOps or SRE role. They are not presented as Data Engineering Institute outcomes.</p>
      <div class="video-grid">${videos}</div>
      <div class="alumni-grid">${cards}</div>
    </section>`;
}

function cohort() {
  const rows = DEI_COHORT_OUTCOMES;
  const body = rows.length
    ? `<table><caption>Upcoming / Inaugural Cohort Outcomes</caption><thead><tr><th>Name</th><th>Role</th><th>Note</th></tr></thead><tbody>${rows
        .map((row) => `<tr><td>${esc(row.name)}</td><td>${esc(row.role)}</td><td>${esc(row.note || "")}</td></tr>`)
        .join("")}</tbody></table>`
    : `<p>The inaugural cohort does not have published outcome rows yet. This section stays empty until verified results are added.</p>`;
  return `<section class="block" id="cohort"><h2>Upcoming / Inaugural Cohort Outcomes</h2>${body}</section>`;
}

function recognitions() {
  const items = RECOGNITIONS.map(
    ([caption, src, alt]) => `<figure><img src="${esc(src)}" alt="${esc(alt)}" width="120" height="64"><figcaption>${esc(caption)}</figcaption></figure>`,
  ).join("");
  return `<section class="block"><h2>Verified affiliations</h2><p>${esc(AFFILIATIONS)}.</p><div class="logo-row">${items}</div></section>`;
}

function gallery() {
  const alt = "Classroom photograph from sister brand DevOps Institute in Powai. The Data Engineering Institute campus is in Thane West.";
  const items = GALLERY.map(
    (id) => `<img src="/campus/gbp/${id}.jpg" alt="${esc(alt)}" width="360" height="240" loading="lazy">`,
  ).join("");
  return `<section class="block"><h2>Classroom photographs from the sister brand</h2><div class="gallery">${items}</div></section>`;
}

function faqs(page) {
  if (!page.faqs || !page.faqs.length) return "";
  const items = page.faqs
    .map(
      (faq) => `<details class="faq"><summary>${esc(faq.q)}</summary><p>${esc(faq.a)}</p></details>`,
    )
    .join("");
  return `<section class="block" id="faq"><h2>Questions from working professionals</h2>${items}</section>`;
}

function keyFacts() {
  const rows = [
    ["Duration", "Six months, weekend classroom, with 30+ live sessions and 10+ projects plus a capstone."],
    ["Mode", "Onsite classroom at the Thane West campus."],
    ["Address", ADDRESS],
    ["Phone", PHONE_DISPLAY],
    ["Hours", HOURS],
    ["Credential", CREDENTIAL],
    ["Placement", `${PLACEMENT}. ${DISCLAIMER}`],
    ["Affiliations", AFFILIATIONS],
    ["Parent", PARENT_LINE],
    ["Listing", `${RATING_LINE}.`],
  ];
  return `<section class="block" id="key-facts"><h2>Key facts</h2>
    <table><caption>Key facts for Data Engineering Institute</caption><tbody>
      ${rows.map(([label, value]) => `<tr><th scope="row">${esc(label)}</th><td>${esc(value)}</td></tr>`).join("")}
    </tbody></table></section>`;
}

function mapBlock() {
  const src = `${GBP_URL}&output=embed`;
  return `<section class="block" id="map"><h2>Map</h2>
    <p>${esc(ADDRESS)}</p>
    <iframe title="Data Engineering Institute on Google Maps" src="${esc(src)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    <p><a href="${esc(GBP_URL)}">Open the Google listing</a> · <a href="${esc(SISTER_URL)}">DevOps Institute, the sister brand</a></p>
  </section>`;
}

function dialog(page) {
  const options = TRACKS.map((track) => {
    const selected = track === page.track ? " selected" : "";
    return `<option${selected}>${esc(track)}</option>`;
  }).join("");
  return `<dialog id="lead-dialog">
    <form method="dialog">
      <h2>Continue on WhatsApp</h2>
      <p data-lead-intent></p>
      <label>Name <input name="name" autocomplete="name" required></label>
      <label>Current Role <input name="role" autocomplete="organization-title" required></label>
      <label>Track <select name="track" required>${options}</select></label>
      <button class="btn btn-wa" type="submit">Continue on WhatsApp</button>
      <button class="btn btn-syllabus" type="button" onclick="document.getElementById('lead-dialog').close()">Close</button>
    </form>
  </dialog>`;
}

const NAV_LABELS = {
  "/data-engineering-agentic-ai": "Programme",
  "/azure-data-engineering-course-mumbai": "Azure",
  "/gcp-data-engineering-course-mumbai": "GCP",
  "/aws-data-engineering-course-mumbai": "AWS",
  "/databricks-snowflake-course-mumbai": "Databricks",
  "/agentic-ai-course-mumbai": "Agentic AI",
  "/data-engineering-course-thane": "Thane",
  "/data-engineering-course-mumbai": "Mumbai",
  "/data-engineering-course-navi-mumbai": "Navi Mumbai",
  "/mentors": "Mentors",
  "/placements": "Placements",
  "/about": "About",
  "/contact": "Contact",
  "/blog/data-science-vs-data-engineering": "Career guide",
};

function nav(pages) {
  const links = pages
    .filter((page) => page.path !== "/404")
    .map((page) => `<a href="${esc(page.path)}">${esc(NAV_LABELS[page.path] || page.h1)}</a>`)
    .join("");
  return `<header class="site-header"><div class="wrap header-row">
      <a class="brand" href="/">${esc(NAME)}</a>
      <nav class="site-nav" aria-label="Primary">${links}</nav>
    </div></header>`;
}

function footer(pages) {
  const links = pages
    .filter((page) => page.path !== "/404")
    .map((page) => `<li><a href="${esc(page.path)}">${esc(page.h1)}</a></li>`)
    .join("");
  return `<footer class="site-footer"><div class="wrap">
      <p>${esc(PARENT_LINE)}.</p>
      <p>${esc(ADDRESS)}</p>
      <p><a href="${PHONE_TEL}">${esc(PHONE_DISPLAY)}</a> · <a href="${esc(SISTER_URL)}">DevOps Institute</a> · <a href="${esc(GBP_URL)}">Google listing</a></p>
      <ul class="footer-links">${links}</ul>
    </div></footer>`;
}

function renderPage(page, pages) {
  const canonical = `${ORIGIN}${page.path === "/404" ? "/404" : page.path}`;
  const needsAnswer = page.kind === "course" || page.kind === "locality" || page.kind === "guide";
  const graph = buildGraph(page);
  const json = JSON.stringify(graph).replace(/</g, "\\u003c");
  const sections = (page.sections || [])
    .map((section) => {
      const steps = section.steps
        ? `<ol class="steps">${section.steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>`
        : "";
      return `<section class="block"><h2>${esc(section.h2)}</h2>${paragraphs(section.paragraphs)}${steps}${table(section.table)}</section>`;
    })
    .join("");
  const cta = page.cta
    ? `<p class="next-step"><a class="btn btn-apply" href="${esc(page.cta.href)}">${esc(page.cta.label)}</a></p>`
    : "";
  const main = `<main class="wrap" id="content">
      <h1>${esc(page.h1)}</h1>
      ${needsAnswer ? `<p data-direct-answer>${esc(page.answer)}</p><p class="updated">Last updated: December 2026</p>` : ""}
      ${checklist()}
      <figure class="hero-photo">
        <picture>
          <source srcset="${HERO.webp}" type="image/webp">
          <img src="${HERO.src}" width="${HERO.width}" height="${HERO.height}" alt="${esc(HERO.alt)}">
        </picture>
        <figcaption>Sister-brand classroom. Data Engineering Institute teaches at Awfis, Kalpataru Prime, Thane West.</figcaption>
      </figure>
      ${actions(page)}
      ${emiHtml()}
      ${highlights()}
      ${page.mentors === false ? "" : mentors()}
      <section class="block intro">${paragraphs(page.intro)}</section>
      ${sections}
      ${cta}
      ${recognitions()}
      ${page.showAlumni ? alumni() : ""}
      ${page.showCohort ? cohort() : ""}
      ${faqs(page)}
      ${gallery()}
      ${keyFacts()}
      ${mapBlock()}
    </main>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta name="robots" content="${esc(page.robots || "index, follow")}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:type" content="website">
<link rel="icon" href="/assets/images/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
<link rel="stylesheet" href="/assets/dei/site.css">
<script type="application/ld+json">${json}</script>
</head>
<body>
${nav(pages)}
${main}
${footer(pages)}
${dialog(page)}
<script src="/assets/dei/lead.js"></script>
</body>
</html>
`;
}

module.exports = { renderPage };
