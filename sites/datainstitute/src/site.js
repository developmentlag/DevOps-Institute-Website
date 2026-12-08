/** Brand constants for Data Engineering Institute. DEI_EMI stays null until a figure is confirmed. */
const DEI_EMI = null;

const ORIGIN = "https://www.datainstitute.in";
const NAME = "Data Engineering Institute";
const ADDRESS = "2nd Floor, Awfis, Kalpataru Prime, Nehru Nagar, Wagle Industrial Estate, Thane West, Thane 400604";
const PHONE_DISPLAY = "+91 99870 58393";
const PHONE_BAR = "099870 58393";
const PHONE_SCHEMA = "+91-9987058393";
const PHONE_TEL = "tel:+919987058393";
const WHATSAPP_NUMBER = "919987058393";
const GBP_URL = "https://www.google.com/maps?cid=11449670655661196516";
const SISTER_URL = "https://www.devopsinstitute.co.in/";
const PARENT_NAME = "IVYTECH INSTITUTE LLP";
const PARENT_LINE = "Operated by IVYTECH INSTITUTE LLP, the parent organisation of DevOps Institute Mumbai";
const SISTER_LABEL = "Verified Alumni Outcomes & Video Stories from Sister Brand: DevOps Institute (Operated by IVYTECH INSTITUTE LLP)";
const PLACEMENT = "5 Tier-1 Interviews Assured + Dedicated Placement Support";
const DISCLAIMER = "Interview assurance applies after 80% attendance, capstone completion, and mock interview clearance. No cohort-level placement or salary outcome figures are included on this page; interview assurance is not a job offer.";
const RATING_LINE = "4.8 stars";
const INDEXNOW_KEY = "c4e8a91d6b2f4703a5e1d8c79f04b625";
const HOURS = "Monday to Friday 10:30-19:30, Saturday 10:30-17:30, Sunday closed";
const AFFILIATIONS = "IIT Patna (Vishlesan iHub), NASSCOM, IBM, Govt. of India (MeitY), and the IIT/Microsoft collaboration";
const CREDENTIAL = "IIT Patna Vishlesan iHub certificate";

const TRACKS = [
  "Cloud Data Engineering & Agentic AI",
  "Azure Data Engineering",
  "GCP Data Engineering",
  "AWS Data Engineering",
  "Databricks, PySpark & Snowflake",
  "Agentic AI",
];

const CHECKS = [
  "Onsite classroom at Awfis, Kalpataru Prime",
  "Weekend batches for working professionals",
  "SQL, Python, Spark and cloud warehouses",
  PLACEMENT,
];

const HIGHLIGHTS = [
  { value: "6 months", label: "Weekend classroom programme" },
  { value: "30+ live", label: "Sessions with instructors" },
  { value: "10+ projects", label: "Plus one capstone" },
  { value: "4.8", label: "Google rating", href: GBP_URL },
];

function leadMessage(page) {
  return `Hi DEI, I'm interested in ${page.leadTopic} (page: ${page.path})`;
}

function leadHref(page) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(leadMessage(page))}`;
}

module.exports = {
  DEI_EMI,
  ORIGIN,
  NAME,
  ADDRESS,
  PHONE_DISPLAY,
  PHONE_BAR,
  PHONE_SCHEMA,
  PHONE_TEL,
  WHATSAPP_NUMBER,
  GBP_URL,
  SISTER_URL,
  PARENT_NAME,
  PARENT_LINE,
  SISTER_LABEL,
  PLACEMENT,
  DISCLAIMER,
  RATING_LINE,
  INDEXNOW_KEY,
  HOURS,
  AFFILIATIONS,
  CREDENTIAL,
  TRACKS,
  CHECKS,
  HIGHLIGHTS,
  leadMessage,
  leadHref,
};
