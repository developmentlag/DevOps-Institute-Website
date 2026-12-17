import { Link } from "react-router-dom";
import GeoGuideLayout, { GuideTable, Prose } from "@/components/GeoGuideLayout";
import { ADDRESS, PHONE, PLACEMENT_DISCLAIMER, PLACEMENT_SUPPORT_LABEL } from "@/data/site";
import { GEO_GUIDE_PAGES } from "@/data/pageMeta";

const meta = GEO_GUIDE_PAGES.find((page) => page.route === "/devops-course-fees-powai");

const answer = `The list fee for the four-month in-person classroom at ${ADDRESS} is about ₹65,000. That covers live labs, batches of about 20 to 25, lifetime recordings, capstone projects and placement support, with EMI available. Call ${PHONE} to confirm the fee sheet.`;

const faqs = [
  {
    q: "What does the ₹65,000 list fee include?",
    a: "It is the published list figure for four months of live classroom labs at Lodha Supremus, batches of about 20 to 25, lifetime access to recordings, capstone projects, and placement support under the published attendance rule. Ask the counsellor to read the current sheet before you pay.",
  },
  {
    q: "Is EMI the same number as the list fee?",
    a: "No. The list fee is about ₹65,000 for the four-month program. EMI is a way to spread payment, and the campus confirms the instalment on the call. Do not treat a monthly figure you saw on another page as this program's list price.",
  },
  {
    q: "Can recordings replace sitting in the batch?",
    a: "Lifetime access to recordings is included so you can replay a lab. It is not a recorded-only product. The teaching happens in the room, in a weekday or weekend batch of about 20 to 25 people.",
  },
  {
    q: "Why mention online cohorts priced at ₹1.5L–₹3L+?",
    a: "Those ranges are what large online cohorts often publish. This page puts them beside the Powai list fee so you can compare format, not so we can speak for Scaler, Mesa or any other school. Confirm their current price on their own site.",
  },
];

const included = [
  ["Live labs", "Four months in the Powai classroom, on the tools rather than on slides."],
  ["Batch size", "About 20 to 25 students in the weekday or weekend sitting."],
  ["Recordings", "Lifetime access to session recordings after you attend."],
  ["Capstone", "A project you can show, built during the program."],
  ["Placement support", PLACEMENT_SUPPORT_LABEL],
  ["EMI", "Available. The counsellor states the instalment from the current sheet."],
];

const compare = [
  ["Tuition", "About ₹65,000 list fee for the four-month classroom.", "Often published at ₹1.5L–₹3L+ for a long online cohort.", "Usually a smaller one-time price for videos you watch alone."],
  ["Format", "In-person labs at Lodha Supremus, plus recordings to replay.", "Remote cohort calls and a shared online schedule.", "Pre-recorded lessons with no live room."],
  ["Workspace", "A managed corporate campus with the class hardware around you.", "Your own desk and whatever network you already have.", "Your own laptop, with no shared lab."],
  ["Mentors", "A mentor in the room who can see the screen.", "Mentors on the cohort's remote channel, varying by school.", "Forum or email help, if the video product offers any."],
  ["Batch size", "About 20 to 25 people.", "Often a much larger remote cohort.", "No batch. You start whenever you press play."],
  ["Interview support", `${PLACEMENT_SUPPORT_LABEL} ${PLACEMENT_DISCLAIMER}`, "Career services differ by school. This page does not audit them.", "Rarely includes mock interviews or a hiring introduction."],
];

const paragraphs = [
  "Read this page when the search was the fee, not the suburb. The figure to hold is about ₹65,000 as the list fee for four months in the room at Lodha Supremus. It is a list reference, not a discount code and not a number a classmate can rewrite in a chat group. The counsellor confirms the sheet that is open when you call.",
  "Included means the live work, the size of the group, the recordings, the capstone and the placement line below. It does not mean a vendor exam voucher, a laptop we ship to your house, or a job. Weekday and weekend batches are both classroom batches. Pick the one you will actually attend. Recordings exist so a missed explanation can be replayed. They do not turn the course into a video library you buy instead of a seat.",
  "EMI is optional structure, not a second list price. If another page on this site mentions a monthly starting point, that line is the institute's published EMI wording. It is not a rival quote for this four-month program. Ask for both numbers in one conversation: the list fee, and the instalment if you want to split it. Write down what was said.",
  "The comparison table is a format comparison. Online cohorts from schools such as Scaler and Mesa are often listed at ₹1.5L–₹3L+. Recorded courses are usually cheaper because nobody is in the room with you. We are not those products. We do not set their prices, and a range in the table is a public pattern, not an invoice from them. Check their sites if you are choosing among them.",
  "Placement support in the included list uses the institute's published line, and it sits next to the condition that line always carries. Interview help is resume reviews, portfolio checks, mocks and referrals after you meet that condition. It is not a statement that every learner is hired. If you want the mechanics, use the placement guide. If you want the commute and the tool order, use the Powai and Andheri East guide.",
  "A fee conversation that skips the building is incomplete. You are paying for a seat in Chandivali, on Saki Vihar Road, with a mentor who can point at your terminal. You are not paying for a login that works from any city. If the trip from your home or office fails a rehearsal, the lower comparison in the table may be the honest product for you. This page would rather say that than pretend the room is virtual.",
  "What the sheet will not hide is the length. Four months is the program this list fee names. A shorter cloud topic inside the wider catalogue is a different seat and is not silently included as a free extra campus. Ask which product the ₹65,000 figure belongs to, and repeat the product name back. The useful call is specific.",
  "Bring one question besides the price: which weekday or weekend sitting has room, and whether recordings are already available for that sitting. Then book the demo if you want to see the hardware and the batch size before you decide. The form on this page is the campus demo form. It does not charge the list fee.",
];

export default function DevopsCourseFeesPowai() {
  return (
    <GeoGuideLayout
      testId="powai-fees-guide"
      title={meta.title}
      description={meta.description}
      h1={meta.text}
      kicker="Powai course fees"
      answer={answer}
      crumbs={[
        { name: "Home", url: "/" },
        { name: "Powai course fees", url: meta.route },
      ]}
      faqs={faqs}
      faqPrefix="powai-fees-faq"
    >
      <section>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">What the list fee covers</h2>
        <Prose paragraphs={paragraphs.slice(0, 3)} />
        <GuideTable caption="Included with the Powai classroom list fee" headers={["Item", "What you get"]} rows={included} />
        <p className="mt-4 text-sm text-slate-600 leading-relaxed">{PLACEMENT_DISCLAIMER}</p>
      </section>
      <section>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">How the formats compare</h2>
        <Prose paragraphs={paragraphs.slice(3)} />
        <GuideTable
          caption="Powai classroom, online cohorts, and recorded courses"
          headers={["Criteria", "DevOps Institute (Powai classroom, ~₹65,000)", "Online cohort bootcamps (Scaler, Mesa and others, ₹1.5L–₹3L+)", "Recorded video courses"]}
          rows={compare}
        />
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          Also see the <Link className="font-semibold text-blue-700 hover:text-blue-800" to="/devops-course-powai-andheri-east">Powai and Andheri East guide</Link>
          {" and the "}
          <Link className="font-semibold text-blue-700 hover:text-blue-800" to="/devops-course-with-placement-mumbai">placement assistance guide</Link>.
        </p>
      </section>
    </GeoGuideLayout>
  );
}
