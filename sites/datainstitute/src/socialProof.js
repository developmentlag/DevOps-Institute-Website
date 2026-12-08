const { DEI_HIRING_PARTNERS } = require("./alumni");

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

function partnerships() {
  const recognitions = RECOGNITIONS.map(([caption, src, alt]) => `<article class="flex min-h-[150px] flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-center shadow-[0_4px_16px_rgba(19,40,78,0.07)]">
      <div class="flex h-14 w-full items-center justify-center">
        <img src="${esc(src)}" alt="${esc(alt)}" width="128" height="56" loading="lazy" decoding="async" class="max-h-14 max-w-[128px] object-contain">
      </div>
      <h3 class="mt-2 font-heading text-sm font-bold leading-snug text-slate-900">${esc(caption)}</h3>
      <span class="mt-2 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[10px] font-semibold text-sky-800">DEI affiliation</span>
    </article>`).join("");
  const partners = DEI_HIRING_PARTNERS.map(([name, src]) => `<div class="flex h-32 w-36 shrink-0 items-center justify-center">
      <img src="${esc(src)}" alt="${esc(name)} logo" width="240" height="120" loading="lazy" decoding="async" class="h-[120px] w-[240px] max-w-full object-contain">
    </div>`).join("");
  const partnerSet = `<div class="dei-partner-marquee-group">${partners}</div>`;

  return `<section class="border-t border-slate-100 bg-gradient-to-b from-white via-slate-50/50 to-white py-8 sm:py-10" id="dei-partnership-certification" data-testid="dei-partnership-certification">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-3xl text-center">
        <h2 class="font-heading text-2xl font-extrabold tracking-tight text-[#173b7a] sm:text-3xl">DEI Affiliations &amp; Certifications</h2>
        <p class="mt-2 text-sm leading-relaxed text-slate-600">Published Data Engineering Institute affiliations.</p>
      </div>
      <div class="mx-auto mt-6 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">${recognitions}</div>
      <div class="mt-10 border-t border-slate-200 pt-8 text-center">
        <h3 class="font-heading text-2xl font-extrabold tracking-tight text-[#173b7a] sm:text-3xl">DEI Hiring Partners</h3>
        <p class="mt-2 text-sm leading-relaxed text-slate-600">Partner logos published by Data Engineering Institute.</p>
        <div class="dei-partner-marquee mx-auto mt-5" role="region" aria-label="Data Engineering Institute hiring partners">
          <div class="dei-partner-marquee-track">
            ${partnerSet}
            <div class="dei-partner-marquee-group dei-partner-marquee-copy" aria-hidden="true">${partners}</div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderSocialProofSections() {
  return partnerships();
}

module.exports = { renderSocialProofSections };
