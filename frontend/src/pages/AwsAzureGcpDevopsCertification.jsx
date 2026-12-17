import { Link } from "react-router-dom";
import GeoGuideLayout, { GuideTable, Prose } from "@/components/GeoGuideLayout";
import { ADDRESS, PHONE } from "@/data/site";
import { GEO_GUIDE_PAGES } from "@/data/pageMeta";

const meta = GEO_GUIDE_PAGES.find((page) => page.route === "/aws-azure-gcp-devops-certification");

const answer = `DevOps Institute prepares you for AWS, Azure and GCP with hands-on labs at ${ADDRESS}. Vendor exam vouchers are booked directly with AWS, Microsoft or Google, not sold by the classroom. Call ${PHONE} to ask which console a batch is opening.`;

const faqs = [
  {
    q: "Will the classroom buy my AWS, Microsoft or Google exam voucher?",
    a: "No. Book the voucher with AWS, Microsoft or Google. This page maps the labs that sit behind those exams. It does not issue badges, and it does not schedule the vendor's test centre.",
  },
  {
    q: "Which exam names does the lab map use?",
    a: "AWS Solutions Architect Associate and AWS DevOps Engineer Professional, Azure Administrator and Azure DevOps Engineer Expert, and Google Associate Cloud Engineer. The map is a study guide for labs, not a registration receipt.",
  },
  {
    q: "Can I prepare for a single cloud instead of all three?",
    a: "Say so when you call. The Powai classroom can spend a sitting inside one console, and the wider program still compares AWS, Azure and GCP so you can tell their networking and identity models apart.",
  },
  {
    q: "Where do the certification labs happen?",
    a: `In the classroom at ${ADDRESS}. You use live consoles there. A voucher, if you buy one, is a separate transaction with the vendor. Call ${PHONE} before you assume an exam date is part of the batch.`,
  },
];

const mapping = [
  ["AWS SAA", "Solutions architect", "IAM, VPC, EC2, S3 and a first recovery story.", "Design a small network and explain why each route exists."],
  ["AWS DOP", "DevOps engineer on AWS", "Pipelines, infrastructure as code and monitoring on AWS.", "Ship a change through a pipeline and show the signal when it fails."],
  ["Azure AZ-104", "Azure administrator", "Entra ID, virtual networks, virtual machines and storage.", "Administer a resource group without using an owner account for daily work."],
  ["Azure AZ-400", "DevOps engineer on Azure", "Azure Pipelines, repos and AKS.", "Build a pipeline that reaches a cluster you can name."],
  ["GCP ACE", "Associate cloud engineer", "IAM, VPC, Compute Engine, Cloud Storage and GKE.", "Deploy a container on GKE and say which firewall rule allowed it."],
];

const labs = [
  ["Live consoles", "AWS, Azure and GCP in the browser, on classroom accounts, not on screenshots."],
  ["IAM", "Users, roles and a habit of not learning as the account root."],
  ["VPC and VNet", "Subnets, routes and the rule that allows or blocks a port."],
  ["EKS, AKS and GKE", "A managed cluster on each cloud, with a deployment you can point at."],
  ["Terraform", "One infrastructure description applied to more than one cloud, with state you can find."],
  ["CI/CD", "A pipeline from a Git push to a running workload."],
  ["Monitoring", "Logs and a dashboard so a green deploy is not a guess."],
];

const paragraphs = [
  "This page is for the search that names a badge: AWS certification, Azure certification, or a combined cloud and DevOps course. The work we can describe is the lab. The badge is the vendor's. AWS, Microsoft and Google sell and schedule their own exams. Nothing on this URL is a voucher, a seat in their test centre, or a pass result.",
  "The map below is how the Powai classroom lines labs up with five exam names people actually ask about. AWS Solutions Architect Associate and AWS DevOps Engineer Professional cover architecture and delivery on Amazon's cloud. Azure Administrator and Azure DevOps Engineer Expert cover administration and delivery on Microsoft's cloud. Associate Cloud Engineer covers the associate engineer path on Google Cloud. If your employer wants a different exam code, say the code on the call. Do not assume this table registered you.",
  "Labs are console time. You open IAM and create a role that is narrower than the account you were given. You build a VPC or a VNet and then break a route on purpose so you can see the symptom. You put a workload on EKS, AKS or GKE and read the service that exposes it. Terraform is the file that should recreate the boring parts. A pipeline is the path from Git to that workload. Monitoring is how you know the path worked after you closed the laptop.",
  "Multi-cloud here means you can compare, not that one afternoon covers three professional exams. A weekday or weekend batch in a group of about 20 to 25 is still a classroom seat at Lodha Supremus. Use the fees guide for the list fee and the commute guide for the trip. Use this guide to decide whether the exam you want has a lab behind it in the room. Book the demo if you want to see the console before you buy a voucher from the vendor.",
];

export default function AwsAzureGcpDevopsCertification() {
  return (
    <GeoGuideLayout
      testId="certification-guide"
      title={meta.title}
      description={meta.description}
      h1={meta.text}
      kicker="AWS, Azure and GCP"
      answer={answer}
      crumbs={[
        { name: "Home", url: "/" },
        { name: "Certification labs", url: meta.route },
      ]}
      faqs={faqs}
      faqPrefix="certification-faq"
    >
      <section>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Which exams the labs line up with</h2>
        <Prose paragraphs={paragraphs.slice(0, 2)} />
        <GuideTable
          caption="Certification lab map"
          headers={["Exam", "Target role", "Core services in class", "Hands-on lab focus"]}
          rows={mapping}
        />
      </section>
      <section>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">What you do in the lab</h2>
        <Prose paragraphs={paragraphs.slice(2)} />
        <GuideTable caption="Hands-on lab breakdown" headers={["Lab", "What you actually touch"]} rows={labs} />
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          <Link className="font-semibold text-blue-700 hover:text-blue-800" to="/devops-course-fees-powai">Powai course fees</Link>
          {" and the "}
          <Link className="font-semibold text-blue-700 hover:text-blue-800" to="/devops-course-powai-andheri-east">Powai and Andheri East guide</Link>
          {" answer the price and the commute. This page does not sell the exam."}
        </p>
      </section>
    </GeoGuideLayout>
  );
}
