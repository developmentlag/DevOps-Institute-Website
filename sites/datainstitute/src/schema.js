const {
  ORIGIN,
  NAME,
  ADDRESS,
  PHONE_SCHEMA,
  GBP_URL,
  SISTER_URL,
  PARENT_NAME,
  CREDENTIAL,
} = require("./site");
const { MENTORS } = require("./mentors");

function organization() {
  return {
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": `${ORIGIN}/#institute`,
    name: NAME,
    url: `${ORIGIN}/`,
    telephone: PHONE_SCHEMA,
    image: `${ORIGIN}/campus/gbp/gbp-4.jpg`,
    logo: {
      "@type": "ImageObject",
      url: `${ORIGIN}/assets/dei/logo.png`,
      contentUrl: `${ORIGIN}/assets/dei/logo.png`,
      width: 517,
      height: 160,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS,
      addressLocality: "Thane West",
      postalCode: "400604",
      addressCountry: "IN",
    },
    parentOrganization: {
      "@type": "Organization",
      name: PARENT_NAME,
    },
    sameAs: [GBP_URL, SISTER_URL],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:30",
        closes: "19:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:30",
        closes: "17:30",
      },
    ],
    areaServed: ["Thane", "Mumbai", "Navi Mumbai"].map((name) => ({ "@type": "City", name })),
  };
}

function courseNode(page) {
  const url = `${ORIGIN}${page.path}`;
  return {
    "@type": "Course",
    "@id": `${url}#course`,
    name: page.h1,
    description: page.description,
    url,
    provider: { "@id": `${ORIGIN}/#institute` },
    educationalCredentialAwarded: CREDENTIAL,
    timeRequired: "P6M",
    inLanguage: "en",
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        courseMode: "onsite",
        courseWorkload: "P6M",
        name: "Weekend onsite classroom",
        location: { "@id": `${ORIGIN}/#institute` },
        courseSchedule: {
          "@type": "Schedule",
          repeatFrequency: "P1W",
          description: "Weekend onsite classroom at the Thane West campus",
        },
      },
    ],
  };
}

function faqNode(page) {
  return {
    "@type": "FAQPage",
    "@id": `${ORIGIN}${page.path}#faq`,
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

function personNodes() {
  return MENTORS.map((mentor) => {
    const person = {
      "@type": "Person",
      "@id": `https://www.devopsinstitute.co.in/trainers#${mentor.slug}`,
      name: mentor.name,
      jobTitle: mentor.jobTitle,
      url: `https://www.devopsinstitute.co.in/trainers#${mentor.slug}`,
      image: `${ORIGIN}/mentors/${mentor.slug}.jpg`,
      sameAs: [mentor.linkedin],
      knowsAbout: mentor.expertise,
      affiliation: { "@id": `${ORIGIN}/#institute` },
    };
    if (mentor.employer) person.worksFor = { "@type": "Organization", name: mentor.employer };
    return person;
  });
}

function articleNode(page) {
  const url = `${ORIGIN}${page.path}`;
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: page.h1,
    description: page.description,
    datePublished: "2026-12-04",
    dateModified: "2026-12-04",
    inLanguage: "en",
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: NAME, url: `${ORIGIN}/` },
    publisher: { "@id": `${ORIGIN}/#institute` },
  };
}

function buildGraph(page) {
  const graph = [organization()];
  if (page.kind === "course" || page.kind === "locality") graph.push(courseNode(page));
  if (page.kind === "guide") graph.push(articleNode(page));
  if (page.faqs && page.faqs.length) graph.push(faqNode(page));
  if (page.mentors !== false) graph.push(...personNodes());
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

module.exports = { buildGraph };
