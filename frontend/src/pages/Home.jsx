import { Link } from "react-router-dom";
import {
  Cloud, Cloudy, CloudCog, GitBranch, Container, Terminal,
  Phone, ArrowRight, CheckCircle2, MapPin, MessageCircle,
} from "lucide-react";
import Seo from "@/components/Seo";
import StudentLifeGallery from "@/components/StudentLifeGallery";
import { AnswerBlock, Breadcrumbs } from "@/components/PageFacts";
import { staticPage } from "@/data/pageMeta";
import EnquiryForm from "@/components/EnquiryForm";
import CampusMap from "@/components/CampusMap";
import CampusGallery from "@/components/CampusGallery";
import FeeHook from "@/components/FeeHook";
import VerifiedOutcomes from "@/components/VerifiedOutcomes";
import PageEndContent from "@/components/PageEndContent";
import { MentorPreview } from "@/components/Mentors";
import FaqAccordion from "@/components/FaqAccordion";
import {
  BUSINESS_NAME, ADDRESS, PHONE, PHONE_TEL, WHATSAPP_URL,
  COURSE_CARDS, CAREER_GUIDE_CARDS, WHY_CHOOSE, HOME_FAQS, GHATKOPAR_URL, buildFlagshipCourseSchema, buildOrgSchema, buildFaqSchema, buildBreadcrumbSchema,
} from "@/data/site";

const CARD_ICONS = [Cloud, Cloudy, CloudCog, GitBranch, Container, Container, Terminal, Terminal, GitBranch];

const HOME_META = staticPage("/");

const NEARBY_LINKS = [
  { label: "Chandivali", href: "/devops-course-in-chandivali" },
  { label: "Powai", href: "/devops-course-in-powai" },
  { label: "Saki Vihar Road", href: "/devops-course-in-chandivali" },
  { label: "Tunga Village", href: "/devops-course-in-chandivali" },
  { label: "Andheri East", href: "/devops-course-in-andheri" },
  { label: "Hiranandani", href: "/devops-course-in-powai" },
  { label: "Saki Naka", href: "/devops-course-in-saki-naka" },
  { label: "Kanjurmarg", href: "/devops-course-in-kanjurmarg" },
  { label: "Ghatkopar", href: GHATKOPAR_URL, external: true },
  { label: "Vikhroli", href: "/devops-course-in-vikhroli" },
  { label: "Chembur", href: "/devops-course-in-chembur" },
  { label: "Vidyavihar", href: "/devops-course-in-vidyavihar" },
  { label: "Jogeshwari", href: "/devops-course-in-jogeshwari" },
  { label: "Vile Parle", href: "/devops-course-in-vile-parle" },
  { label: "Kandivali", href: "/devops-course-in-kandivali" },
  { label: "Wadala", href: "/devops-course-in-wadala" },
];

export default function Home() {
  return (
    <div data-testid="home-page">
      <Seo
        title={HOME_META.title}
        siteName={BUSINESS_NAME}
        description={HOME_META.description}
        jsonLd={[
          buildFlagshipCourseSchema(),
          buildOrgSchema(),
          buildFaqSchema(HOME_FAQS),
          buildBreadcrumbSchema([{ name: "Home", url: "/" }]),
        ]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white hero-grid" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 relative">
          <AnswerBlock answer={HOME_META.answer} demoHref="#enquiry">
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-700 w-fit">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Classroom Training in Powai, Mumbai
            </p>
            <Breadcrumbs crumbs={[{ name: "Home", href: "/" }]} />
            <h1 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Become a <span className="text-blue-700">DevOps Engineer</span> in Just 4 Months
            </h1>
            <FeeHook demoHref="#enquiry" testId="home-fee-hook" className="mt-5" />
          </AnswerBlock>
        </div>
      </section>

      {/* COURSES */}
      <section className="py-12 sm:py-16 lg:py-20" data-testid="courses-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase font-bold tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Our Courses
            </span>
            <h2 className="mt-4 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              Cloud &amp; DevOps Courses in Mumbai, Taught Hands-On
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              From an AWS course near Chandivali to a complete DevOps course in Mumbai, every program at our Powai campus
              is built around practical labs and career-focused cloud skills.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSE_CARDS.map((card, i) => {
              const Icon = CARD_ICONS[i % CARD_ICONS.length];
              return (
                <Link
                  key={card.testId}
                  to={card.to}
                  data-testid={card.testId}
                  className="group bg-white rounded-xl border border-slate-200 hover:border-blue-300 p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 group-hover:bg-blue-100 transition-colors">
                    <Icon className="h-5 w-5 text-blue-700" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">{card.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{card.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                    Get Course Details
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="mt-12">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">Career &amp; Skills Guides</h3>
            <p className="mt-2 text-sm text-slate-600">Explore role-focused guides alongside the course catalog.</p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CAREER_GUIDE_CARDS.map((guide) => (
                <Link
                  key={guide.to}
                  to={guide.to}
                  data-testid={`career-guide-card-${guide.to.slice(1)}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5 hover:border-blue-300 hover:bg-white transition-colors"
                >
                  <h4 className="font-heading font-bold text-slate-900">{guide.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
                    Read guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StudentLifeGallery />
      <CampusGallery />
      <VerifiedOutcomes />
      <MentorPreview />

      {/* WHY CHOOSE */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white" data-testid="why-choose-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase font-bold tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Why Choose Us
            </span>
            <h2 className="mt-4 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              A DevOps Training Institute in Mumbai Focused on Real Skills
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((item, i) => (
              <div key={item.title} className="bg-slate-50 rounded-xl border border-slate-200 p-6" data-testid={`why-choose-card-${i + 1}`}>
                <CheckCircle2 className="h-6 w-6 text-emerald-500" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARN NEAR YOU */}
      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50" data-testid="learn-near-you-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase font-bold tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Learn Near You
            </span>
            <h2 className="mt-4 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              Cloud &amp; DevOps Classes Near Chandivali, Powai &amp; Andheri East
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Searching for an "AWS Azure GCP course near me"? Our campus at Lodha Supremus on Saki Vihar Road is minutes
              from Tunga Village and Chandivali, and a short commute from Hiranandani, Powai, Saki Naka, Kanjurmarg and
              Andheri East — making quality cloud training genuinely local.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {NEARBY_LINKS.map((area) => {
              const className = "inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-400";
              const inner = (
                <>
                  <MapPin className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  {area.label}
                </>
              );
              return area.external ? (
                <a key={area.label} href={area.href} className={className} rel="noopener noreferrer" target="_blank">{inner}</a>
              ) : (
                <Link key={area.label} to={area.href} className={className}>{inner}</Link>
              );
            })}
          </div>
        </div>
      </section>

      <CampusMap />

      {/* ENQUIRY */}
      <section id="enquiry" className="py-12 sm:py-16 lg:py-20" data-testid="enquiry-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                Student Enquiry
              </span>
              <h2 className="mt-4 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
                Book a Free Demo Class &amp; Counselling Call
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Tell us what you want to learn — DevOps, AWS, Azure, GCP, Kubernetes or Terraform — and our counsellor
                will call you back with the syllabus, batch timings, fees and placement details.
              </p>
              <address className="not-italic mt-8 rounded-xl bg-slate-50 border border-slate-200 p-5 text-sm text-slate-700" data-testid="enquiry-nap">
                <p className="font-semibold text-slate-900">{BUSINESS_NAME}</p>
                <p className="mt-1">{ADDRESS}</p>
                <p className="mt-1">
                  Phone:{" "}
                  <a href={PHONE_TEL} data-testid="enquiry-phone-link" className="font-semibold text-blue-700">
                    {PHONE}
                  </a>
                </p>
              </address>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <EnquiryForm source="home" testIdPrefix="enquiry" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="bg-blue-800" data-testid="call-cta-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Talk to a Cloud &amp; DevOps Career Counsellor Today
          </h2>
          <p className="mt-3 text-blue-100 max-w-2xl mx-auto">
            One call is the fastest way to get batch timings, fees, syllabus and placement details for our Powai campus.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={PHONE_TEL}
              data-testid="cta-band-call-button"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white py-3 px-8 text-base font-semibold text-blue-800 shadow-md hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now: {PHONE}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="cta-band-whatsapp-button"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] py-3 px-8 text-base font-semibold text-white shadow-md hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <PageEndContent />
      <section className="py-12 sm:py-16 lg:py-20" data-testid="faq-preview-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs uppercase font-bold tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Common Questions
            </span>
            <h2 className="mt-4 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/faqs"
              data-testid="faq-preview-view-all-link"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              View all FAQs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50 border-t border-slate-200" data-testid="campus-philosophy-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            Why We Operate Inside a Premium Coworking Space
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Rather than renting low-cost standalone classrooms, DevOps Institute deliberately operates from a Grade-A managed corporate workspace at Lodha Supremus, Chandivali, Powai. We pay significantly higher deposits and monthly rents than a traditional classroom because it directly benefits our students: enterprise-grade infrastructure, modern hardware exposure (including Mac workstations), high-speed corporate networking, and daily proximity to active tech companies and professionals. Major funded schools like Scaler and Mesa use the exact same coworking-campus model—we bring that environment to DevOps learners at roughly 1/20th of their tuition cost.
          </p>
        </div>
      </section>
    </div>
  );
}
