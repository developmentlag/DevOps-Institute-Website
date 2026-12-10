import { CAMPUS_PHOTOS, GBP_PROFILE_URL, GOOGLE_REVIEWS_STATS, TESTIMONIALS, THANE_HOME } from "@/data/site";
import { GBP_GALLERY, GBP_HERO } from "@/data/gbpPhotos";
import { MENTORS } from "@/data/mentors";

/**
 * Agentic AI Build Day.
 *
 * bookingUrl stays "[PAYMENT LINK]" until the ₹499 payment link exists.
 * purchaseOn:
 *   "form"    — Book scrolls to the registration form. A valid submit opens
 *               WhatsApp and fires Meta Purchase on this page.
 *   "payment" — takes effect only when bookingUrl is a real link. The form
 *               is hidden, Book opens that link, and Purchase is not fired
 *               here. Fire Purchase on the payment-success page instead.
 */
export const BUILD_DAY_CONFIG = {
  bookingUrl: "[PAYMENT LINK]",
  metaPixelId: "1173828687057674",
  showStickyBarAfterPx: 700,
  purchaseOn: "form",
};

export const BUILD_DAY_PATH = "/agentic-ai-build-day";
export const BUILD_DAY_TITLE = "Agentic AI Build Day — Thane | DevOps Institute Mumbai";
export const BUILD_DAY_DESCRIPTION =
  "A 4-hour, in-person session in Thane for anyone from an IT background. Build a working AI agent from scratch. ₹499. 35 seats. Lunch included.";
export const BUILD_DAY_VISIBLE_TEXT = "Stop being the person AI replaces.";
export const BUILD_DAY_DATE = "Sunday 20 December";
export const BUILD_DAY_DATE_ISO = "2026-12-20";
export const BUILD_DAY_WHATSAPP_LABEL = "Agentic AI Build Day 20 Dec";

export const BUILD_DAY_PHONE_E164 = "919987058393";
export const BUILD_DAY_PHONE_DISPLAY = "+91 99870 58393";
export const BUILD_DAY_PHONE_TEL = "tel:+919987058393";
export const BUILD_DAY_WHATSAPP_BASE = `https://wa.me/${BUILD_DAY_PHONE_E164}`;

export const BUILD_DAY_ADDRESS =
  "2nd Floor, Awfis, Kalpataru Prime, Nehru Nagar, Wagle Industrial Estate, Thane West, Thane 400604";
export const BUILD_DAY_LANDMARK = "Near Ashar IT Park";
export const BUILD_DAY_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Awfis Kalpataru Prime, Wagle Industrial Estate, Thane West 400604");
export const BUILD_DAY_CAMPUS_SITE = THANE_HOME;

export const BUILD_DAY_ENQUIRY_URL = `${process.env.REACT_APP_BACKEND_URL || ""}/api/enquiries`;
export const BUILD_DAY_COURSE_NAME = "Agentic AI Build Day";

export function isPlaceholderBookingUrl(url = BUILD_DAY_CONFIG.bookingUrl) {
  return !url || String(url).trim().startsWith("[");
}

/** Payment mode is both flags. A placeholder link never hides the form. */
export function isPaymentCheckout(config = BUILD_DAY_CONFIG) {
  return config.purchaseOn === "payment" && !isPlaceholderBookingUrl(config.bookingUrl);
}

export const ROLE_OPTIONS = [
  { value: "Testing", label: "Testing" },
  { value: "Support", label: "Support" },
  { value: "Development", label: "Development" },
  { value: "DevOps-Cloud", label: "DevOps-Cloud" },
  { value: "Other", label: "Other" },
];

export const PIXEL_CATEGORY_BEFORE_FORM = "general";

export function roleLabel(value) {
  return ROLE_OPTIONS.find((option) => option.value === value)?.label || value;
}

export function buildDayWhatsAppUrl({ name, phone, role, pageUrl }) {
  const text = [
    BUILD_DAY_WHATSAPP_LABEL,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Role: ${roleLabel(role)}`,
    `Page: ${pageUrl}`,
  ].join("\n");
  return `${BUILD_DAY_WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
}

export const BUILD_DAY_WHATSAPP_INTRO = `${BUILD_DAY_WHATSAPP_BASE}?text=${encodeURIComponent(BUILD_DAY_WHATSAPP_LABEL)}`;

const PHOTOS = [...GBP_GALLERY, GBP_HERO];

function photoById(id) {
  const photo = PHOTOS.find((item) => item.id === id);
  if (!photo) throw new Error(`Missing campus photo ${id}`);
  return photo;
}

export const HERO_PHOTO = photoById("gbp-1");
export const GALLERY_PHOTOS = ["gbp-8", "gbp-3", "gbp-4", "gbp-2"].map(photoById);
export const TRAINER_HELPING_PHOTO = CAMPUS_PHOTOS.find((photo) => photo.src.endsWith("/campus-classroom.webp"));

export const TRAINER = MENTORS.find((mentor) => mentor.slug === "meharnafis");
export const MENTOR_STRIP = ["ankitshukla11", "amit-mishra-aa77477b", "yogesh-devpura-baa8366"].map((slug) =>
  MENTORS.find((mentor) => mentor.slug === slug),
);

export const BUILD_DAY_RATING = {
  value: GOOGLE_REVIEWS_STATS.ratingValue,
  count: GOOGLE_REVIEWS_STATS.reviewCount,
  href: GBP_PROFILE_URL,
};

export const BUILD_DAY_TESTIMONIALS = TESTIMONIALS;

export const HERO_EYEBROW = "For anyone from an IT background";
export const HERO_SUB =
  "This Sunday, build your own AI agent from scratch — in a real Thane classroom, with a trainer beside you.";

export const FOR_YOU = [
  "You work in IT, across testing, support, development, ops or somewhere nearby, and you keep seeing \"AI agents\" in job descriptions",
  "You want more than a ChatGPT wrapper tutorial",
  "You've watched tutorials but never built anything",
  "You learn better in a room than on a screen",
];

export const MISSIONS = [
  {
    id: "qa",
    role: "Tester mission",
    title: "An agent that tests your app",
    points: ["Reads the requirements", "Writes test cases and runs them", "Explains failures in plain English"],
  },
  {
    id: "support",
    role: "Support mission",
    title: "An agent that works the ticket queue",
    points: ["Reads incoming tickets and sorts them by urgency", "Searches logs and docs for the fix", "Drafts the reply"],
  },
  {
    id: "dev",
    role: "Developer mission",
    title: "An agent that talks to your database",
    points: ["Connects to a database", "Writes and runs SQL", "Answers questions in plain English"],
  },
];

export const AGENDA = [
  ["10:00", "Settle in, laptop setup, chai"],
  ["10:15", "What an AI agent actually is, no jargon"],
  ["10:30", "Build together: your core agent", "Laptops open"],
  ["11:30", "Break"],
  ["11:40", "Pick your mission", "Laptops open"],
  ["12:50", "Show and tell: run your agent in front of the room"],
  ["1:30", "What a career in AI engineering looks like, plus our program"],
  ["1:50", "Lunch together"],
];

export const BUILD_DAY_FAQS = [
  {
    q: "What do I need to bring?",
    a: "A laptop with at least 8GB RAM. We send setup steps after you book.",
  },
  {
    q: "Do I need to know Python?",
    a: "Basic is enough. If you've written any script or query, you'll keep up.",
  },
  {
    q: "I have an IT background. Will I fit in?",
    a: "Yes. IT professionals across testing, support, development, ops and more build the same core agent, then pick a mission.",
  },
  {
    q: "Is there an online option?",
    a: "No. That's the point.",
  },
  {
    q: "Is lunch really included?",
    a: "Yes.",
  },
  {
    q: "Can I get a refund?",
    a: "Not satisfied for any reason? We refund your full ₹499, no questions asked. On the day, if you don't leave with a working agent, we refund your ₹499 before you walk out.",
  },
  {
    q: "Where exactly is it?",
    a: `${BUILD_DAY_ADDRESS}. Landmark: ${BUILD_DAY_LANDMARK}.`,
  },
];
