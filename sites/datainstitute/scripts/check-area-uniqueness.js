const { pages } = require("../src/content");

const THRESHOLD = 0.25;
const MIN_WORDS = 8;
const LOCAL = pages.filter((page) => page.kind === "locality");
const ALIASES = {
  "/data-engineering-course-thane": ["thane west", "wagle estate", "wagle industrial estate", "ghodbunder road", "ghodbunder", "mulund", "kalpataru prime", "thane"],
  "/data-engineering-course-mumbai": ["central line", "western line", "powai", "bkc", "andheri", "mumbai"],
  "/data-engineering-course-navi-mumbai": ["navi mumbai", "thane-belapur road", "trans-harbour", "mindspace airoli", "millennium business park", "ghansoli", "belapur", "airoli", "vashi"],
};

function words(value) {
  return String(value || "").trim().split(/\s+/).filter(Boolean).length;
}

function editorial(page) {
  const parts = [page.answer, ...(page.intro || [])];
  for (const section of page.sections || []) {
    parts.push(section.h2, ...(section.paragraphs || []));
    if (section.table) {
      parts.push(section.table.caption, ...(section.table.headers || []), ...(section.table.rows || []).flat());
    }
    if (section.steps) parts.push(...section.steps);
  }
  for (const faq of page.faqs || []) parts.push(faq.q, faq.a);
  return parts.filter(Boolean).join(" ");
}

function sentences(text) {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => words(sentence) >= MIN_WORDS);
}

function normalize(sentence, aliases) {
  let value = sentence.toLowerCase().replace(/[^a-z0-9%+\s]/g, " ");
  const sorted = [...aliases].sort((a, b) => b.length - a.length);
  for (const alias of sorted) value = value.split(alias).join(" area ");
  return value.replace(/\s+/g, " ").trim();
}

function overlap(a, b) {
  if (!a.length || !b.length) return 0;
  const setB = new Set(b);
  let shared = 0;
  for (const sentence of new Set(a)) if (setB.has(sentence)) shared += 1;
  return shared / Math.min(new Set(a).size, setB.size);
}

function run() {
  const prepared = LOCAL.map((page) => {
    const raw = sentences(editorial(page));
    return { page, raw, normalized: raw.map((sentence) => normalize(sentence, ALIASES[page.path] || [])) };
  });
  const lines = [];
  const failures = [];
  for (let i = 0; i < prepared.length; i += 1) {
    for (let j = i + 1; j < prepared.length; j += 1) {
      const ratio = overlap(prepared[i].normalized, prepared[j].normalized);
      const pct = `${(ratio * 100).toFixed(1)}%`;
      const label = `${prepared[i].page.path} vs ${prepared[j].page.path}: ${pct} shared sentences`;
      lines.push(label);
      console.log(`area-uniqueness ${label}`);
      if (ratio > 0) {
        const setB = new Set(prepared[j].normalized);
        const shared = [...new Set(prepared[i].normalized)].filter((sentence) => setB.has(sentence));
        for (const sentence of shared) console.log(`  shared: ${sentence}`);
      }
      if (ratio > THRESHOLD) failures.push(`${label} exceeds 25%`);
    }
  }
  if (LOCAL.length !== 3) failures.push(`expected 3 locality pages, found ${LOCAL.length}`);
  if (failures.length) {
    console.error(failures.join("\n"));
    process.exit(1);
  }
  console.log("PASS area uniqueness under 25%");
  return { lines, failures };
}

if (require.main === module) run();

module.exports = { run };
