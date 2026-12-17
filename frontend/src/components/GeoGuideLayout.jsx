import Seo from "@/components/Seo";
import FaqAccordion from "@/components/FaqAccordion";
import DemoBookingForm from "@/components/DemoBookingForm";
import { Breadcrumbs, DirectAnswer } from "@/components/PageFacts";
import { BUSINESS_NAME, buildBreadcrumbSchema, buildFaqSchema } from "@/data/site";

export default function GeoGuideLayout({
  testId,
  title,
  description,
  h1,
  kicker,
  answer,
  crumbs,
  faqs,
  faqPrefix,
  children,
}) {
  return (
    <div data-testid={testId}>
      <Seo
        title={title}
        siteName={BUSINESS_NAME}
        description={description}
        jsonLd={[
          buildBreadcrumbSchema(crumbs),
          buildFaqSchema(faqs),
        ]}
      />
      <article>
        <section className="bg-gradient-to-b from-blue-50 via-white to-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <Breadcrumbs crumbs={crumbs.map((crumb) => ({ name: crumb.name, href: crumb.url }))} />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">{kicker}</p>
            <h1 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              {h1}
            </h1>
            <DirectAnswer>{answer}</DirectAnswer>
          </div>
        </section>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
          {children}
          <section>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Common questions</h2>
            <div className="mt-6">
              <FaqAccordion items={faqs} idPrefix={faqPrefix} />
            </div>
          </section>
        </div>
      </article>
      <section id="enquiry" className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Book a demo class</h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Use the same demo form as the Powai campus. A counsellor calls you back with batch timing for this page.
          </p>
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <DemoBookingForm />
          </div>
        </div>
      </section>
    </div>
  );
}

export function GuideTable({ caption, headers, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="mt-4 w-full min-w-[640px] text-sm border border-slate-200">
        <caption className="text-left font-heading font-bold text-slate-900 px-3 py-2 bg-slate-50 border-b border-slate-200">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-slate-200">
            {headers.map((header) => (
              <th key={header} scope="col" className="text-left font-semibold text-slate-900 px-3 py-2 align-top">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-slate-200">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={cell} scope="row" className="text-left font-semibold text-slate-900 px-3 py-2 align-top">
                    {cell}
                  </th>
                ) : (
                  <td key={cell} className="px-3 py-2 align-top text-slate-600 leading-relaxed">
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Prose({ paragraphs }) {
  return paragraphs.map((paragraph) => (
    <p key={paragraph.slice(0, 48)} className="mt-4 text-base text-slate-600 leading-relaxed">
      {paragraph}
    </p>
  ));
}
