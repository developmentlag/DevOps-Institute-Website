import { Link } from "react-router-dom";
import GeoGuideLayout, { GuideTable, Prose } from "@/components/GeoGuideLayout";
import { ADDRESS, PHONE } from "@/data/site";
import { GEO_GUIDE_PAGES } from "@/data/pageMeta";

const meta = GEO_GUIDE_PAGES.find((page) => page.route === "/devops-course-powai-andheri-east");

const answer = `DevOps Institute teaches classroom DevOps at ${ADDRESS}. Commuters from Saki Naka Metro, Hiranandani Gardens, Andheri East, Marol and Ghatkopar West join live labs in groups of about 20 to 25. Weekday batches suit freshers. Weekend batches suit working professionals. Call ${PHONE}.`;

const faqs = [
  {
    q: "Is this Andheri classroom a different building from the Powai campus?",
    a: "No. The only room this page describes is Lodha Supremus on Saki Vihar Road in Chandivali, Powai. Andheri East, Marol and Hiranandani are starting points, not extra campuses.",
  },
  {
    q: "Which metro stop should I test before I enrol?",
    a: "Use Saki Naka or Marol Naka on Metro Line 1, then the last mile along Saki Vihar Road. Do the ride once at the hour you would leave for class, because a map minute and a Mumbai minute are different.",
  },
  {
    q: "Do weekday and weekend batches teach a different tool list?",
    a: "They follow the same four-month sequence: Linux, Git, Jenkins, Docker, Kubernetes, Terraform, AWS, Azure and GCP. The difference is the day of the week, not a shorter syllabus for people who already have a job.",
  },
  {
    q: "How many people sit in the room?",
    a: "Batches are kept to about 20 to 25 students so a mentor can look at the screen in front of you. Ask the counsellor which sitting still has a seat before you assume either the weekday or the weekend group is open.",
  },
];

const commute = [
  ["Saki Naka Metro", "Line 1 stop nearest the usual last mile. From the station, continue along Saki Vihar Road toward Tunga Village and Lodha Supremus."],
  ["Hiranandani Gardens", "Already on the Powai side. The trip is across to Saki Vihar Road, not a cross-city change of trains."],
  ["Andheri East", "Metro Line 1 toward Saki Naka, or a road trip that ends on Saki Vihar Road. This page does not claim a classroom inside Andheri itself."],
  ["Marol", "Marol Naka is the next Line 1 station. The last mile is the same short hop toward Chandivali, not a second campus."],
  ["Ghatkopar West", "Leave the central line or the LBS side, join Metro Line 1, and get down at Saki Naka before the Saki Vihar Road last mile."],
];

const syllabus = [
  ["Linux", "Shell, files, permissions, processes and the port a service listens on."],
  ["Git", "Branches, reviews and conflicts, practised as a team habit."],
  ["Jenkins", "A pipeline that builds when you push, not a diagram of one."],
  ["Docker", "Images, containers and Compose for a two-process lab."],
  ["Kubernetes", "Pods, deployments, services and an ingress you can explain."],
  ["Terraform", "HCL, state and a small network you can rebuild."],
  ["AWS", "Identity, compute, storage and a VPC sketch in the console."],
  ["Azure", "A resource group, a virtual network and identity you can justify."],
  ["GCP", "A project, Compute Engine and a first container service."],
];

const paragraphs = [
  "This URL is a commute and syllabus note for people who already name Powai, Chandivali, Saki Naka, Hiranandani, Andheri East, Marol or Ghatkopar West when they call. It does not replace the suburb pages. Those pages stay where they are. Use this one when the decision is whether you can repeat the trip to one room for four months.",
  "The room does not move to meet the train you prefer. You travel to Lodha Supremus. If a brochure or a chat message offers you a different pin for Andheri or a temporary lab inside a mall, ignore it and use the address at the top of this page. The phone on the page is the campus phone. Ask for the DevOps batch, then ask which day still has space.",
  "Small groups are part of the format, not a slogan. About 20 to 25 people means the person teaching can see a failed command instead of hearing about it later. Weekday sittings are the ordinary match for freshers and students who can keep daytime hours. Weekend sittings are the ordinary match for people who are already at work Monday to Friday. Both sittings walk the same tool list. Neither sitting publishes a clock-by-clock grid here, so the call has to do that.",
  "Treat the table as a way to choose a rehearsal, not as a timetable the city will honour. Autos queue, Line 1 stalls, and the Andheri-Kurla corridor has bad evenings. What you can check is the shape: two Line 1 stations, a last mile on Saki Vihar Road, a short Powai-side hop from Hiranandani, and a change onto Line 1 if you start at Ghatkopar West. Ride it once before you pay.",
  "The four months begin with the machine, not with a cloud logo. Linux is the shell, permissions, processes and enough networking to say which port is open. Git is next, because a pipeline without history is a folder you cannot trust. You branch, you propose a change, and you fix a conflict while someone else can see the screen. Jenkins is the third step: the build runs because you pushed, and you can point at the log when it does not.",
  "Docker is where the laptop excuse ends. You write a Dockerfile, run the container, and add Compose when a second process has to answer the first. Kubernetes follows as an orchestration problem you type: a pod, a deployment, a service, an ingress. Terraform sits in the same stretch of the course so the network is a file, with state you can name, rather than a console you hope you remember.",
  "AWS, Azure and GCP are taught as three consoles you compare. On AWS you touch identity, compute, storage and a VPC sketch. On Azure you build a resource group, a virtual network and an identity story. On GCP you open a project, use Compute Engine and meet a container service. The useful skill is saying how a security group, a network security group and a firewall rule differ, because you clicked all three in class.",
  "Money, hiring support and vendor exams each have their own page, so this one does not repeat their figures or their rules. Read the fees guide before you compare a recorded course. Read the placement guide before you assume an interview is included without conditions. Read the certification guide before you expect this classroom to sell an exam voucher. Then book the demo if you want to see the lab before you choose a day.",
];

export default function DevopsCoursePowaiAndheriEast() {
  return (
    <GeoGuideLayout
      testId="powai-andheri-guide"
      title={meta.title}
      description={meta.description}
      h1={meta.text}
      kicker="Powai and Andheri East"
      answer={answer}
      crumbs={[
        { name: "Home", url: "/" },
        { name: "Powai and Andheri East", url: meta.route },
      ]}
      faqs={faqs}
      faqPrefix="powai-andheri-faq"
    >
      <section>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">How people reach the classroom</h2>
        <Prose paragraphs={paragraphs.slice(0, 4)} />
        <GuideTable caption="Access to Lodha Supremus, Chandivali" headers={["Starting point", "How you get there"]} rows={commute} />
      </section>
      <section>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Four-month syllabus snapshot</h2>
        <Prose paragraphs={paragraphs.slice(4)} />
        <GuideTable caption="Tools in the four-month sequence" headers={["Tool", "What you practise"]} rows={syllabus} />
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          Related guides: <Link className="font-semibold text-blue-700 hover:text-blue-800" to="/devops-course-fees-powai">Powai course fees</Link>
          {", "}
          <Link className="font-semibold text-blue-700 hover:text-blue-800" to="/devops-course-with-placement-mumbai">placement assistance</Link>
          {", "}
          <Link className="font-semibold text-blue-700 hover:text-blue-800" to="/aws-azure-gcp-devops-certification">AWS, Azure and GCP labs</Link>.
        </p>
      </section>
    </GeoGuideLayout>
  );
}
