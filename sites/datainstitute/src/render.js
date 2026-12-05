const {
  DEI_EMI,
  ORIGIN,
  NAME,
  ADDRESS,
  PHONE_DISPLAY,
  PHONE_BAR,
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
  alt: "Classroom batch at DevOps Institute Powai, the sister brand. This photograph is not the Thane West campus.",
};

const GALLERY = ["gbp-1", "gbp-3", "gbp-6", "gbp-8", "gbp-2", "gbp-7", "gbp-9", "gbp-10"];

const RECOGNITIONS = [
  ["IIT Patna (Vishlesan iHub)", "/images/certifications/iit-patna-vishlesan.png", "IIT Patna Vishlesan iHub mark"],
  ["NASSCOM", "/images/certifications/nasscom.svg", "NASSCOM mark"],
  ["IBM", "/images/certifications/ibm.svg", "IBM mark"],
  ["Govt. of India (MeitY)", "/images/certifications/emblem-india.svg", "Government of India emblem"],
  ["IIT and Microsoft collaboration", "/images/certifications/microsoft.svg", "Microsoft mark"],
];

const COURSES = [
  ["/data-engineering-agentic-ai", "Cloud Data Engineering & Agentic AI"],
  ["/azure-data-engineering-course-mumbai", "Azure & Data Factory"],
  ["/gcp-data-engineering-course-mumbai", "GCP & BigQuery"],
  ["/aws-data-engineering-course-mumbai", "AWS & Glue"],
  ["/databricks-snowflake-course-mumbai", "Databricks & Snowflake"],
  ["/agentic-ai-course-mumbai", "Agentic AI"],
];

const LOCATIONS = [
  ["/data-engineering-course-thane", "Thane West"],
  ["/data-engineering-course-mumbai", "Mumbai"],
  ["/data-engineering-course-navi-mumbai", "Navi Mumbai"],
];

const SIMPLE_NAV = [
  ["/", "Home"],
  ["/about", "About"],
  ["/placements", "Placements"],
  ["/mentors", "Mentors"],
  ["/blog/data-science-vs-data-engineering", "Career guide"],
  ["/contact", "Contact"],
];

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function icon(paths, cls) {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

const PHONE_ICON = icon('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>', "h-4 w-4 shrink-0");
const PIN_ICON = icon('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>', "h-3.5 w-3.5 shrink-0 text-blue-200");
const PIN_BADGE = icon('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>', "h-3.5 w-3.5 shrink-0 text-blue-700");
const CHECK_ICON = icon('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/>', "h-4 w-4 shrink-0 text-blue-700");
const CHAT_ICON = icon('<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>', "h-4 w-4 shrink-0");
const MENU_ICON = icon('<path d="M4 6h16M4 12h16M4 18h16"/>', "h-6 w-6");
const CHEVRON = icon('<path d="m6 9 6 6 6-6"/>', "h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180");
const CAL_ICON = icon('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', "h-5 w-5");
const USERS_ICON = icon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', "h-5 w-5");
const STAR_ICON = icon('<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"/>', "h-5 w-5");
const AWARD_ICON = icon('<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>', "h-5 w-5");

const STAT_ICONS = [CAL_ICON, USERS_ICON, AWARD_ICON, STAR_ICON];

function paragraphs(list) {
  return (list || []).map((text) => `<p class="mt-3 text-base leading-relaxed text-slate-700">${esc(text)}</p>`).join("");
}

function table(tableData) {
  if (!tableData) return "";
  const head = tableData.headers.map((cell) => `<th scope="col" class="px-3 py-2 text-left font-semibold">${esc(cell)}</th>`).join("");
  const body = tableData.rows
    .map((row) => `<tr class="border-t border-slate-200">${row.map((cell) => `<td class="px-3 py-2 align-top">${esc(cell)}</td>`).join("")}</tr>`)
    .join("");
  return `<div class="mt-4 overflow-x-auto"><table class="w-full border border-slate-200 bg-white text-sm"><caption class="bg-slate-50 px-3 py-2 text-left font-semibold">${esc(tableData.caption)}</caption><thead class="border-b border-slate-200 bg-white"><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function h1Html(h1) {
  const accents = ["Placement", "Thane West", "Mumbai", "Interview Process", "Faculty", "Career Path", "IVYTECH INSTITUTE LLP"];
  const found = accents.find((word) => h1.includes(word));
  if (!found) return esc(h1);
  const at = h1.indexOf(found);
  return `${esc(h1.slice(0, at))}<span class="text-blue-700">${esc(found)}</span>${esc(h1.slice(at + found.length))}`;
}

function linkClass(active) {
  return active
    ? "rounded-md bg-blue-50 px-2.5 py-2 text-sm font-medium text-blue-700"
    : "rounded-md px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900";
}

function dropdown(label, links, current) {
  const active = links.some(([href]) => href === current);
  const items = links
    .map(([href, text]) => `<a href="${esc(href)}" class="block px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 ${href === current ? "bg-blue-50 text-blue-700" : ""}">${esc(text)}</a>`)
    .join("");
  return `<div class="relative group">
    <button type="button" class="${linkClass(active)} inline-flex items-center gap-1" aria-haspopup="true">${esc(label)}</button>
    <div class="invisible absolute left-0 top-full z-50 mt-1 w-72 rounded-lg border border-slate-200 bg-white py-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">${items}</div>
  </div>`;
}

function header(page) {
  const href = leadHref(page);
  const current = page.path;
  const simple = SIMPLE_NAV.map(([path, label]) => {
    if (label === "About") {
      return `<a href="${esc(path)}" class="${linkClass(current === path)}">${esc(label)}</a>${dropdown("Courses", COURSES, current)}${dropdown("Locations", LOCATIONS, current)}`;
    }
    return `<a href="${esc(path)}" class="${linkClass(current === path)}">${esc(label)}</a>`;
  }).join("");
  const mobileGroup = (title, links) =>
    `<p class="px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">${esc(title)}</p>${links
      .map(([path, label]) => `<a href="${esc(path)}" class="block rounded-md px-3 py-2.5 text-sm font-medium ${current === path ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-100"}">${esc(label)}</a>`)
      .join("")}`;
  return `<header class="sticky top-0 z-50">
    <div class="border-b border-blue-900 bg-blue-800 text-blue-100">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 sm:text-sm lg:px-8">
        <a href="${PHONE_TEL}" class="inline-flex items-center gap-1.5 font-semibold text-white hover:text-blue-200">${PHONE_ICON}<span>${esc(PHONE_BAR)}</span></a>
        <p class="hidden items-center gap-1.5 truncate md:inline-flex">${PIN_ICON}<span>${esc(ADDRESS)}</span></p>
        <p class="text-blue-200 md:hidden">Thane West</p>
      </div>
    </div>
    <nav class="border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md" aria-label="Main navigation">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-20 items-center justify-between gap-3">
          <a href="/" class="flex shrink-0 items-center">
            <picture>
              <source srcset="/assets/dei/logo.webp" type="image/webp">
              <img src="/assets/dei/logo.png" alt="Data Engineering Institute logo" width="517" height="160" class="h-10 w-auto">
            </picture>
          </a>
          <div class="hidden items-center gap-0.5 lg:flex">${simple}
            <div class="ml-2 flex shrink-0 items-center gap-2">
              <a href="${esc(href)}" class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-700 px-3.5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-800">${CHAT_ICON}WhatsApp</a>
              <a href="${PHONE_TEL}" class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-700 px-3.5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-800">${PHONE_ICON}Call Now</a>
            </div>
          </div>
          <button type="button" id="nav-toggle" class="inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100 lg:hidden" aria-expanded="false" aria-controls="mobile-menu" aria-label="Toggle navigation menu">${MENU_ICON}</button>
        </div>
      </div>
      <div id="mobile-menu" class="hidden max-h-[calc(100dvh-18rem)] overflow-y-auto border-t border-slate-200 bg-white pb-6 lg:hidden">
        <div class="space-y-1 px-4 py-3">
          ${SIMPLE_NAV.map(([path, label]) => `<a href="${esc(path)}" class="block rounded-md px-3 py-2.5 text-sm font-medium ${current === path ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-100"}">${esc(label)}</a>`).join("")}
          ${mobileGroup("Courses", COURSES)}
          ${mobileGroup("Locations", LOCATIONS)}
          <a href="${esc(href)}" class="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-3 py-3 text-sm font-semibold text-white hover:bg-blue-800">${CHAT_ICON}WhatsApp</a>
          <a href="${PHONE_TEL}" class="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-3 py-3 text-sm font-semibold text-white">${PHONE_ICON}Call Now</a>
        </div>
      </div>
    </nav>
  </header>`;
}

function ctaPair(page) {
  const href = leadHref(page);
  const message = esc(leadMessage(page));
  const button = (label, kind, cls) =>
    `<a data-lead="${kind}" data-message="${message}" href="${esc(href)}" class="${cls}">${esc(label)}</a>`;
  const dark = "inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3.5 text-center text-sm font-semibold text-white shadow-md hover:bg-slate-800";
  const outline = "inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-blue-700 bg-white px-5 py-3.5 text-center text-sm font-semibold text-blue-800 hover:bg-blue-50";
  const blue = "mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-800";
  return `<div class="mt-6 flex flex-col gap-3 sm:flex-row">${button("Download Syllabus", "syllabus", dark)}${button("Book Free Demo", "demo", outline)}</div>${button("Apply Now", "apply", blue)}`;
}

function checklist() {
  const items = CHECKS.map((item) => `<li class="flex items-center gap-2 text-sm font-medium text-slate-700">${CHECK_ICON}<span>${esc(item)}</span></li>`).join("");
  return `<ul class="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">${items}</ul><p class="mt-3 max-w-3xl text-sm leading-relaxed text-slate-500">${esc(DISCLAIMER)}</p>`;
}

function highlights() {
  const cards = HIGHLIGHTS.map((item, index) => {
    const inner = `<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">${STAT_ICONS[index % STAT_ICONS.length]}</span><span class="min-w-0"><span class="block font-heading text-lg font-extrabold leading-tight text-slate-900">${esc(item.value)}</span><span class="mt-1 block text-xs font-medium leading-snug text-slate-600">${esc(item.label)}</span></span>`;
    const cls = "flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm";
    return item.href ? `<a class="${cls}" href="${esc(item.href)}">${inner}</a>` : `<div class="${cls}">${inner}</div>`;
  }).join("");
  return `<div class="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">${cards}</div><p class="mt-3 text-sm text-slate-600"><a class="font-semibold text-blue-700" href="${esc(GBP_URL)}">${esc(RATING_LINE)}</a> on the Google listing.</p>`;
}

function photo() {
  return `<figure class="relative min-h-[380px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xl glow-blue">
    <picture>
      <source srcset="${HERO.webp}" type="image/webp">
      <img src="${HERO.src}" width="${HERO.width}" height="${HERO.height}" alt="${esc(HERO.alt)}" class="h-[420px] w-full object-cover">
    </picture>
    <span class="absolute left-4 top-4 inline-flex max-w-[16rem] items-center gap-1.5 rounded-full border border-slate-100 bg-white/95 px-3.5 py-1.5 text-xs font-bold leading-snug text-blue-700 shadow-sm">Sister-brand classroom · DevOps Institute Powai</span>
    <div class="absolute bottom-4 left-4 rounded-xl border border-slate-100 bg-white/95 px-5 py-3.5 shadow-lg">
      <p class="font-heading text-2xl font-extrabold leading-none text-blue-700">5</p>
      <p class="mt-1 text-xs font-medium text-slate-600">Tier-1 interviews assured</p>
    </div>
    <figcaption class="border-t border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600">Sister-brand classroom · DevOps Institute Powai</figcaption>
  </figure>`;
}

function mentors() {
  const cards = MENTORS.map((mentor) => {
    const where = mentor.employer || mentor.former || "";
    return `<li id="${esc(mentor.slug)}" class="rounded-xl border ${mentor.highlight ? "border-blue-300 ring-2 ring-blue-100" : "border-slate-200"} bg-white p-5">
      <div class="flex items-start gap-4">
        <img src="/mentors/${esc(mentor.slug)}.jpg" width="96" height="96" alt="" class="h-16 w-16 rounded-full object-cover">
        <div>
          <h3 class="font-heading text-lg font-bold text-slate-900">${esc(mentor.name)}</h3>
          <p class="mt-1 text-sm text-slate-700">${esc(mentor.headline)}</p>
          ${mentor.experience ? `<p class="mt-1 text-sm font-medium text-slate-800">${esc(mentor.experience)}</p>` : ""}
          ${where ? `<p class="mt-1 text-sm text-slate-700">${esc(where)}</p>` : ""}
          ${mentor.highlight ? `<p class="mt-2 inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">Data and AI practitioner on the published profile</p>` : ""}
        </div>
      </div>
      <ul class="mt-3 flex flex-wrap gap-2">${mentor.expertise.map((item) => `<li class="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800">${esc(item)}</li>`).join("")}</ul>
      <p class="mt-3 text-sm leading-relaxed text-slate-600">${esc(mentor.detail)}</p>
      <p class="mt-3"><a class="text-sm font-semibold text-blue-700 hover:text-blue-800" href="${esc(mentor.linkedin)}">${esc(mentor.name)} on LinkedIn</a></p>
    </li>`;
  }).join("");
  return `<section class="mt-10" id="mentors"><h2 class="font-heading text-2xl font-bold text-slate-900">Mentors from sister brand DevOps Institute</h2>
    <p class="mt-3 text-slate-700">Names, titles and LinkedIn URLs are the verified DevOps Institute profiles. Highlighted cards are the data-platform and AI practitioners. Roles are shown honestly and are not data engineering outcomes.</p>
    <ul class="mt-6 space-y-4">${cards}</ul></section>`;
}

function alumni() {
  const videos = ALUMNI_REELS.map((reel) => `<figure class="alumni-video rounded-xl border border-slate-200 bg-white p-3">
      <video controls preload="metadata" poster="${esc(reel.poster)}" class="aspect-[9/16] w-full rounded-lg bg-slate-900 object-cover" width="360" height="640"><source src="${esc(reel.src)}" type="video/mp4"></video>
      <figcaption class="mt-3 space-y-1 text-sm">
        <strong class="block text-slate-900">${esc(reel.title)}</strong>
        <span class="block font-medium text-slate-700">${esc(reel.role)}</span>
        <span class="sister-label mt-2 block rounded-lg bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-800">${esc(SISTER_LABEL)}</span>
        ${reel.linkedin ? `<a class="font-semibold text-blue-700" href="${esc(reel.linkedin)}">LinkedIn</a>` : ""}
        <a class="ml-2 font-semibold text-blue-700" href="${esc(reel.url)}">Video source</a>
      </figcaption>
    </figure>`).join("");
  const cards = ALUMNI_STORIES.map((story) => `<article class="alumni-card rounded-xl border border-slate-200 bg-white p-4">
      <img src="${esc(story.photo)}" width="96" height="96" alt="" class="h-16 w-16 rounded-full object-cover">
      <h3 class="mt-3 font-heading text-lg font-bold text-slate-900">${esc(story.name)}</h3>
      <p class="text-sm font-medium text-slate-700">${esc(story.role)} · ${esc(story.company)}</p>
      <p class="sister-label mt-2 rounded-lg bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-800">${esc(SISTER_LABEL)}</p>
      <p class="mt-2 text-sm text-slate-600">Cloud, DevOps or SRE outcome from the sister brand, not a data engineering placement.</p>
      <a class="mt-2 inline-flex text-sm font-semibold text-blue-700" href="${esc(story.linkedin)}">LinkedIn profile</a>
    </article>`).join("");
  return `<section class="mt-12" id="alumni">
      <h2 class="font-heading text-2xl font-bold text-slate-900">${esc(SISTER_LABEL)}</h2>
      <p class="mt-3 text-slate-700">These videos and cards keep the person's actual Cloud, DevOps or SRE role. They are not presented as Data Engineering Institute outcomes.</p>
      <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${videos}</div>
      <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${cards}</div>
    </section>`;
}

function featuredAlumni() {
  const cards = ALUMNI_STORIES.slice(0, 3).map((story) => `<article class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <img src="${esc(story.photo)}" width="96" height="96" alt="" loading="lazy" class="h-16 w-16 rounded-full object-cover">
      <h3 class="mt-3 font-heading text-lg font-bold text-slate-900">${esc(story.name)}</h3>
      <p class="text-sm font-medium text-slate-700">${esc(story.role)} · ${esc(story.company)}</p>
      <a class="mt-2 inline-flex text-sm font-semibold text-blue-700" href="${esc(story.linkedin)}">LinkedIn profile</a>
    </article>`).join("");
  return `<section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" id="placement-stories">
      <h2 class="font-heading text-2xl font-bold text-slate-900">Placement success stories</h2>
      <p class="mt-2 text-sm leading-relaxed text-slate-600">Verified DevOps Institute sister-brand outcomes in Cloud, DevOps and SRE roles. These are not Data Engineering Institute placements.</p>
      <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${cards}</div>
      <details class="mt-5 rounded-xl border border-slate-200 bg-white px-4">
        <summary class="cursor-pointer py-4 font-semibold text-slate-900">View all verified alumni stories and videos</summary>
        <div class="pb-4">${alumni()}</div>
      </details>
    </section>`;
}

function cloudAIContext() {
  const topics = [
    ["01", "Modernise data systems", "Connect existing data sources to repeatable pipelines instead of isolated scripts.", "Industry infographic about legacy enterprise AI systems"],
    ["02", "Choose cloud compute", "Match storage and processing choices to workload, reliability and budget.", "Cloud infrastructure comparison infographic"],
    ["03", "Build governed data", "Make permissions, lineage and data quality part of the platform.", "India AI compute infrastructure infographic"],
    ["04", "Integrate AI tools", "Connect models and business systems through explicit, testable interfaces.", "Examples of AI used in operational systems"],
    ["05", "Orchestrate workflows", "Coordinate data jobs and AI steps with observable dependencies.", "Infographic about integration and AI orchestration"],
    ["06", "Operate in production", "Add evaluation, monitoring, recovery and release practices before launch.", "GenAI pilot-to-production infographic"],
  ];
  const cards = topics.map(([number, title, copy, alt]) => `<article class="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
      <img src="/assets/dei/ai-insight-${Number(number)}.avif" alt="${alt}" width="1024" height="1024" loading="lazy" decoding="async" class="aspect-square w-full rounded-lg bg-slate-50 object-contain">
      <div class="px-1 pb-1 pt-4">
        <span class="text-xs font-bold tracking-wider text-blue-700">${number}</span>
        <h3 class="mt-1 font-heading text-lg font-bold text-slate-900">${title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-slate-600">${copy}</p>
      </div>
    </article>`).join("");
  return `<section class="border-y border-slate-200 bg-slate-50 py-12 sm:py-16" aria-labelledby="cloud-ai-heading">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <p class="text-sm font-bold uppercase tracking-wider text-blue-700">Cloud-native AI</p>
      <h2 id="cloud-ai-heading" class="mt-2 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-slate-900">Build AI systems that work beyond the demo</h2>
      <p class="mt-3 max-w-3xl leading-relaxed text-slate-600">The work spans dependable data foundations, cloud infrastructure, orchestration and production operations. Learn the connected engineering practices, not just model interfaces.</p>
      <div class="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${cards}</div>
    </div>
  </section>`;
}

function programHighlights() {
  const highlights = [
    ["Classroom training", "Weekend, instructor-led learning at the Thane West campus."],
    ["Live project practice", "Build and review data pipelines with SQL, Python and cloud tools."],
    ["Project feedback", "Practise role-relevant scenarios and strengthen technical problem-solving."],
    ["IIT Patna certificate", "Earn the Vishlesan iHub programme certificate on completion."],
  ];
  const cards = highlights.map(([title, copy]) => `<article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <span class="block h-1 w-12 rounded-full bg-blue-700"></span>
      <h3 class="mt-4 font-heading text-lg font-bold text-slate-900">${title}</h3>
      <p class="mt-2 text-sm leading-relaxed text-slate-600">${copy}</p>
    </article>`).join("");
  return `<section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8" aria-labelledby="program-highlights-heading">
    <h2 id="program-highlights-heading" class="font-heading text-2xl font-bold text-slate-900">Programme highlights</h2>
    <p class="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">Structured classroom learning, practical work and clear feedback—presented on clean, high-contrast cards.</p>
    <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">${cards}</div>
  </section>`;
}

function cohort() {
  const rows = DEI_COHORT_OUTCOMES;
  const body = rows.length
    ? table({ caption: "Upcoming / Inaugural Cohort Outcomes", headers: ["Name", "Role", "Note"], rows: rows.map((row) => [row.name, row.role, row.note || ""]) })
    : `<p class="mt-3 text-slate-700">The inaugural cohort does not have published outcome rows yet. This section stays empty until verified results are added.</p>`;
  return `<section class="mt-12" id="cohort"><h2 class="font-heading text-2xl font-bold text-slate-900">Upcoming / Inaugural Cohort Outcomes</h2>${body}</section>`;
}

function recognitions() {
  const items = RECOGNITIONS.map(
    ([caption, src, alt]) => `<figure class="rounded-xl border border-slate-200 bg-white p-4 text-center"><img src="${esc(src)}" alt="${esc(alt)}" width="120" height="64" class="mx-auto h-12 w-auto object-contain"><figcaption class="mt-2 text-xs font-semibold text-slate-700">${esc(caption)}</figcaption></figure>`,
  ).join("");
  return `<section class="mt-12"><h2 class="font-heading text-2xl font-bold text-slate-900">Verified affiliations</h2><p class="mt-3 text-slate-700">${esc(AFFILIATIONS)}.</p><div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">${items}</div></section>`;
}

function gallery() {
  const alt = "Classroom photograph from DevOps Institute Powai, the sister brand. Not the Thane West campus.";
  const items = GALLERY.map((id) => `<img src="/campus/gbp/${id}.jpg" alt="${esc(alt)}" width="360" height="240" loading="lazy" class="h-48 w-full rounded-xl object-cover">`).join("");
  return `<section class="mt-12"><h2 class="font-heading text-2xl font-bold text-slate-900">Classroom photographs from the sister brand</h2><p class="mt-3 text-sm font-semibold text-slate-600">Sister-brand classroom · DevOps Institute Powai. These photographs are not from Thane West.</p><div class="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">${items}</div></section>`;
}

function faqs(page) {
  if (!page.faqs || !page.faqs.length) return "";
  const items = page.faqs
    .map(
      (faq) => `<details class="group border-b border-slate-200 px-1"><summary class="flex cursor-pointer list-none items-center justify-between py-4 text-left text-base font-semibold text-slate-900">${esc(faq.q)}${CHEVRON}</summary><p class="pb-4 text-sm leading-relaxed text-slate-600">${esc(faq.a)}</p></details>`,
    )
    .join("");
  return `<section class="mt-12" id="faq"><h2 class="font-heading text-2xl font-bold text-slate-900">Questions from working professionals</h2><div class="mt-4 rounded-xl border border-slate-200 bg-white px-4">${items}</div></section>`;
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
  return `<section class="mt-12" id="key-facts"><h2 class="font-heading text-2xl font-bold text-slate-900">Key facts</h2>
    <table class="mt-4 w-full border border-slate-200 bg-white text-sm"><caption class="bg-slate-50 px-3 py-2 text-left font-heading font-bold text-slate-900">Key facts</caption><tbody>
      ${rows.map(([label, value]) => `<tr class="border-t border-slate-200"><th scope="row" class="w-36 px-3 py-2 text-left align-top font-semibold">${esc(label)}</th><td class="px-3 py-2">${esc(value)}</td></tr>`).join("")}
    </tbody></table></section>`;
}

function mapBlock() {
  const src = `${GBP_URL}&output=embed`;
  return `<section class="mt-12" id="map"><h2 class="font-heading text-2xl font-bold text-slate-900">Map</h2>
    <p class="mt-3 text-slate-700">${esc(ADDRESS)}</p>
    <iframe title="Data Engineering Institute on Google Maps" src="${esc(src)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="mt-4 h-80 w-full rounded-2xl border border-slate-200"></iframe>
    <p class="mt-3 text-sm"><a class="font-semibold text-blue-700" href="${esc(GBP_URL)}">Open the Google listing</a> · <a class="font-semibold text-blue-700" href="${esc(SISTER_URL)}">DevOps Institute, the sister brand</a></p>
  </section>`;
}

function dialog(page) {
  const options = TRACKS.map((track) => `<option${track === page.track ? " selected" : ""}>${esc(track)}</option>`).join("");
  return `<dialog id="lead-dialog" class="w-[min(440px,calc(100vw-2rem))] rounded-2xl border-0 p-6 shadow-2xl">
    <form method="dialog">
      <h2 class="font-heading text-xl font-bold text-slate-900">Continue on WhatsApp</h2>
      <p data-lead-intent class="mt-1 text-sm text-slate-500"></p>
      <label class="mt-4 block text-sm font-semibold text-slate-800">Name <input name="name" autocomplete="name" required class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"></label>
      <label class="mt-3 block text-sm font-semibold text-slate-800">Current Role <input name="role" autocomplete="organization-title" required class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"></label>
      <label class="mt-3 block text-sm font-semibold text-slate-800">Track <select name="track" required class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal">${options}</select></label>
      <button class="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white hover:bg-blue-800" type="submit">Continue on WhatsApp</button>
      <button class="mt-2 inline-flex w-full items-center justify-center rounded-lg border border-slate-300 py-3 text-sm font-semibold" type="button" onclick="document.getElementById('lead-dialog').close()">Close</button>
    </form>
  </dialog>`;
}

function footer() {
  const courseLinks = COURSES.map(([href, label]) => `<li><a class="hover:text-sky-400" href="${esc(href)}">${esc(label)}</a></li>`).join("");
  const placeLinks = LOCATIONS.map(([href, label]) => `<li><a class="hover:text-sky-400" href="${esc(href)}">${esc(label)}</a></li>`).join("");
  return `<footer class="bg-slate-900 text-slate-300" data-testid="site-footer">
    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
      <div>
        <picture>
          <source srcset="/assets/dei/logo-white.webp" type="image/webp">
          <img src="/assets/dei/logo-white.png" alt="Data Engineering Institute logo" width="517" height="160" class="h-10 w-auto">
        </picture>
        <address class="mt-5 text-sm not-italic leading-relaxed">
          <p class="font-semibold text-white">${esc(NAME)}</p>
          <p class="mt-2">${esc(ADDRESS)}</p>
          <p class="mt-2">Phone: <a class="font-semibold text-blue-300 hover:text-blue-200" href="${PHONE_TEL}">${esc(PHONE_DISPLAY)}</a></p>
          <p class="mt-3">${esc(PARENT_LINE)}.</p>
        </address>
        <a class="mt-5 inline-flex text-sm font-semibold text-sky-300 hover:text-sky-200" href="${esc(SISTER_URL)}">DevOps Institute, the sister brand</a>
      </div>
      <nav aria-label="Courses"><p class="font-heading text-sm font-bold uppercase tracking-wider text-white">Courses</p><ul class="mt-4 space-y-2.5 text-sm">${courseLinks}</ul></nav>
      <nav aria-label="Locations"><p class="font-heading text-sm font-bold uppercase tracking-wider text-white">Locations</p><ul class="mt-4 space-y-2.5 text-sm">${placeLinks}
        <li><a class="hover:text-sky-400" href="/mentors">Mentors</a></li>
        <li><a class="hover:text-sky-400" href="/placements">Placements</a></li>
        <li><a class="hover:text-sky-400" href="/about">About</a></li>
        <li><a class="hover:text-sky-400" href="/contact">Contact</a></li>
        <li><a class="hover:text-sky-400" href="/blog/data-science-vs-data-engineering">Career guide</a></li>
      </ul></nav>
      <div>
        <p class="font-heading text-sm font-bold uppercase tracking-wider text-white">Visit the campus</p>
        <p class="mt-4 text-sm">${esc(ADDRESS)}</p>
        <div class="mt-4 flex flex-wrap gap-2.5">
          <a class="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700" href="${esc(GBP_URL)}">${PIN_ICON}View on Google</a>
          <a class="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800" href="https://wa.me/919987058393">${CHAT_ICON}WhatsApp</a>
        </div>
        <a class="mt-3 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800" href="${PHONE_TEL}">${PHONE_ICON}Call ${esc(PHONE_BAR)}</a>
      </div>
    </div>
  </footer>`;
}

function sticky(page) {
  const href = esc(leadHref(page));
  const message = esc(leadMessage(page));
  const emi = DEI_EMI == null || DEI_EMI === "" ? "" : `<p class="text-center text-sm font-semibold text-blue-50">${esc(DEI_EMI)}</p>`;
  return `<div class="fixed inset-x-0 bottom-0 z-50 border-t border-slate-800 bg-slate-900 px-3 py-2.5 shadow-2xl">
    ${emi}
    <div class="mx-auto flex max-w-3xl flex-col gap-2 sm:flex-row">
      <a data-lead="syllabus" data-message="${message}" href="${href}" class="inline-flex flex-1 items-center justify-center rounded-lg bg-white px-3 py-3 text-center text-sm font-semibold text-slate-900 hover:bg-blue-50">Download Syllabus</a>
      <a data-lead="demo" data-message="${message}" href="${href}" class="inline-flex flex-1 items-center justify-center rounded-lg border border-blue-300 bg-blue-700 px-3 py-3 text-center text-sm font-semibold text-white hover:bg-blue-600">Book Free Demo</a>
    </div>
  </div>`;
}

function floating(page) {
  return `<a href="${esc(leadHref(page))}" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" class="fixed bottom-40 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-blue-700 px-4 py-3 font-semibold text-white shadow-lg hover:bg-blue-800">${CHAT_ICON}<span class="hidden sm:inline">WhatsApp Us</span></a>`;
}

function renderPage(page, pages) {
  const canonical = `${ORIGIN}${page.path === "/404" ? "/404" : page.path}`;
  const needsAnswer = page.kind === "course" || page.kind === "locality" || page.kind === "guide";
  const json = JSON.stringify(buildGraph(page)).replace(/</g, "\\u003c");
  const sections = (page.sections || [])
    .map((section) => {
      const steps = section.steps ? `<ol class="mt-4 list-decimal space-y-2 pl-5 text-slate-700">${section.steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>` : "";
      return `<section class="mt-10"><h2 class="font-heading text-2xl font-bold text-slate-900">${esc(section.h2)}</h2>${paragraphs(section.paragraphs)}${steps}${table(section.table)}</section>`;
    })
    .join("");
  const cta = page.cta
    ? `<p class="mt-8"><a class="inline-flex rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800" href="${esc(page.cta.href)}">${esc(page.cta.label)}</a></p>`
    : "";
  const answer = needsAnswer
    ? `<p data-direct-answer class="mt-4 max-w-3xl text-base leading-relaxed text-slate-800">${esc(page.answer)}</p><p class="updated mt-3 text-sm text-slate-500">Last updated: December 2026</p>`
    : "";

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
<meta property="og:image" content="${esc(ORIGIN)}/assets/dei/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(ORIGIN)}/assets/dei/og.png">
<link rel="icon" href="/assets/dei/favicon.png" type="image/png" sizes="48x48">
<link rel="apple-touch-icon" href="/assets/dei/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
<link rel="stylesheet" href="/assets/dei/site.css">
<script type="application/ld+json">${json}</script>
</head>
<body class="bg-slate-50 pb-28 text-slate-900">
${header(page)}
<main id="content">
  <section class="hero-grid border-b border-slate-200">
    <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <p class="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">${PIN_BADGE}<span class="text-blue-700">Classroom training in Thane West</span></p>
      <h1 class="mt-4 max-w-4xl font-heading text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">${h1Html(page.h1)}</h1>
      ${answer}
      <div class="mt-8 grid items-start gap-8 lg:grid-cols-12">
        <div class="lg:col-span-7">${checklist()}${ctaPair(page)}</div>
        <div class="lg:col-span-5">${photo()}</div>
      </div>
      ${highlights()}
    </div>
  </section>
  ${page.kind === "course" || page.kind === "locality" ? featuredAlumni() : ""}
  ${page.showCloudAIContext ? cloudAIContext() + programHighlights() : ""}
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    ${page.mentors === false ? "" : mentors()}
    <section class="mt-10">${paragraphs(page.intro)}</section>
    ${sections}
    ${cta}
    ${recognitions()}
    ${page.path === "/placements" && page.showAlumni ? alumni() : ""}
    ${page.showCohort ? cohort() : ""}
    ${faqs(page)}
    ${gallery()}
    ${keyFacts()}
    ${mapBlock()}
  </div>
</main>
${footer(pages)}
${sticky(page)}
${floating(page)}
${dialog(page)}
<script src="/assets/dei/lead.js"></script>
</body>
</html>
`;
}

module.exports = { renderPage };
