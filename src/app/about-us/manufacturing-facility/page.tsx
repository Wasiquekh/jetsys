import type { Metadata } from "next";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import StickyHeader from "../../components/StickyHeader";
import JsonLd from "../../components/JsonLd";
import { aboutPageNode, faqNode } from "@/lib/structured-data";
import { graph } from "@/lib/schema-base";

const route = "/about-us/manufacturing-facility";

export const metadata: Metadata = {
  title: "Defence Manufacturing Facility at Taloja, Maharashtra | Jetsys Defence",
  description:
    "The Jetsys Defence manufacturing facility at Taloja, Maharashtra — what the unit builds, which processes run in house, what is sourced, and how inspection works before dispatch.",
  alternates: { canonical: `https://www.jetsys.co.in${route}` },
};

// Six answers. Each ends on an on-page anchor, which is navigation rather than
// part of the answer, so the anchor is dropped from the schema text only.
// Answers 1 and 4 point at the same section on purpose, with different anchor
// text each time.
const faqs = [
  {
    question: "Does Jetsys Defence manufacture or only supply?",
    answer:
      "Equipment is manufactured at the Taloja unit — ground support equipment, test rigs and wiring harnesses. Airborne raw materials and aircraft spares are supplied rather than made.",
    anchor: { label: "Made here, and sourced", href: "#in-house-vs-sourced" },
  },
  {
    question: "Where is the manufacturing unit?",
    answer:
      "Taloja, in the industrial belt east of Navi Mumbai, Maharashtra. The registered office is in Vashi. Both sites are in the Mumbai metropolitan region.",
    anchor: { label: "The Taloja unit", href: "#facility" },
  },
  {
    question: "What processes run at the unit?",
    answer:
      "Assembly and functional build of complete units, and wiring and harness build to drawing or to print.",
    anchor: { label: "What the unit can do", href: "#capabilities" },
  },
  {
    question: "Does Jetsys Defence accept build-to-print work?",
    answer:
      "Yes on harness work: looms, cables and harnesses are built to drawing or to print, with in-process inspection and full electrical testing before an assembly closes.",
    anchor: { label: "What is made here", href: "#in-house-vs-sourced" },
  },
  {
    question: "What inspection happens before dispatch?",
    answer:
      "In-process checks during assembly and wiring, and a dispatch release without which nothing leaves the site.",
    anchor: { label: "Inspection and test on site", href: "#quality-control" },
  },
  {
    question: "What is built at Taloja?",
    answer:
      "Ground support equipment — tow bars, jacks, trolleys, ground power units and test rigs — and aircraft looms, cables and harnesses.",
    anchor: { label: "What comes out of the unit", href: "#what-we-make" },
  },
];

// AboutPage and FAQPage only. Organization is sitewide and @id-referenced, so
// the AboutPage points at that one node, and the BreadcrumbList comes from the
// root layout.
//
// No LocalBusiness and no Place: the plot number, complex, PIN code and GST
// number stay on /contact-us, and the address entity belongs to that page. No
// Product, Service, Offer, Review or AggregateRating. No Certification and no
// hasCredential: no certificate is named in the copy, in either direction. No
// ImageObject: the page carries no photographs, because none exist.
const structuredData = graph(
  aboutPageNode({ route }),
  faqNode({ route, entries: faqs.map(({ question, answer }) => ({ question, answer })) }),
);

const headingClass = "text-2xl md:text-3xl font-bold text-[#5C5649] mb-4 scroll-mt-28";
const proseClass = "font-medium text-base";
const linkClass = "text-primary underline underline-offset-2 hover:no-underline";

export default function ManufacturingFacilityPage() {
  return (
    <>
      <Header />
      <StickyHeader />
      <JsonLd data={structuredData} />
      <main>
        <div className="container">
          <h1 className="text-primary text-[26px] md:text-[40px] font-extrabold uppercase mb-5 horizon">
            Our Defence Manufacturing Facility at Taloja, Maharashtra
          </h1>

          <p className={`${proseClass} max-w-3xl`}>
            Our defence manufacturing facility in Maharashtra is at Taloja, east of Navi
            Mumbai, and it is where the ground support equipment, test rigs and wiring
            harnesses Jetsys Defence designs are actually built. What leaves it is a
            finished, inspected unit rather than a set of parts. Raw materials are the
            exception: those we source and supply. More{" "}
            <Link href="/about-us" className={linkClass}>about Jetsys Defence</Link>.
          </p>

          <section id="facility" className="mt-12">
            <h2 className={headingClass}>The Taloja unit</h2>
            <p className={`${proseClass} max-w-3xl`}>
              Jetsys Defence runs one manufacturing unit, at Taloja. The defence
              manufacturing facility in Maharashtra sits in the industrial belt east of Navi
              Mumbai; the registered office stays at Vashi.
            </p>
            <p className={`${proseClass} max-w-3xl mt-4`}>
              The unit is laid out in one direction rather than by department: goods inward
              and material storage at one end, then assembly and wiring, then inspection,
              then dispatch. The people here work under the operations and engineering leads
              set out on our{" "}
              <Link href="/about-us/leadership" className={linkClass}>
                leadership and engineering team
              </Link>{" "}
              page.
            </p>
          </section>

          <section id="capabilities" className="mt-12">
            <h2 className={headingClass}>What the unit can do</h2>
            <p className={`${proseClass} max-w-3xl`}>Two processes run under this roof.</p>
            <ul className={`${proseClass} max-w-3xl list-disc pl-5 mt-3 space-y-2`}>
              <li>
                Assembly — fitting, alignment and functional build of complete units, where a
                tow bar or a servicing trolley becomes an item rather than a kit.
              </li>
              <li>
                Wiring and harness build — looms, cables and harnesses built to drawing or to
                print, with in-process inspection and 100% electrical testing before an
                assembly closes.
              </li>
            </ul>
            <p className={`${proseClass} max-w-3xl mt-4`}>
              The{" "}
              <Link href="/products/aviation-equipment/ground-test-equipment" className={linkClass}>
                ground test equipment
              </Link>{" "}
              built here and most{" "}
              <Link href="/solutions/indegenization" className={linkClass}>
                indigenisation programmes
              </Link>{" "}
              start as a drawing and finish on this floor.
            </p>
          </section>

          <section id="quality-control" className="mt-12">
            <h2 className={headingClass}>Inspection and test on site</h2>
            <p className={`${proseClass} max-w-3xl`}>
              Inspection is in-house. In-process checks sit at defined points during assembly
              and wiring, and the dispatch release is the last gate — nothing leaves the site
              without it.
            </p>
            <p className={`${proseClass} max-w-3xl mt-4`}>
              Equipment that needs a rig to prove it goes to the same bench that handles{" "}
              <Link href="/solutions/testing-maintenance" className={linkClass}>
                testing and maintenance
              </Link>{" "}
              for units already in service.
            </p>
          </section>

          <section id="in-house-vs-sourced" className="mt-12">
            <h2 className={headingClass}>Made here, and sourced</h2>
            <p className={`${proseClass} max-w-3xl`}>
              Every manufacturer buys something in, and a page that implies otherwise is
              making a claim no engineer believes.
            </p>
            <p className={`${proseClass} max-w-3xl mt-4`}>
              Made at Taloja: assembly, wiring and harness build — the processes set out
              above.
            </p>
            <p className={`${proseClass} max-w-3xl mt-4`}>
              Supplied rather than made: airborne raw materials, and aircraft spares and
              systems. Raw materials are a supply line in their own right rather than
              something we make.
            </p>
            <p className={`${proseClass} max-w-3xl mt-4`}>
              Build to print and build to spec are both accepted on harness work.
            </p>
          </section>

          <section id="what-we-make" className="mt-12">
            <h2 className={headingClass}>What comes out of the unit</h2>
            <p className={`${proseClass} max-w-3xl`}>Two families come off this floor.</p>
            <ul className={`${proseClass} max-w-3xl list-disc pl-5 mt-3 space-y-2`}>
              <li>
                <Link href="/products/aviation-equipment" className={linkClass}>
                  Aviation ground support equipment
                </Link>{" "}
                — tow bars, jacks, nitrogen and servicing trolleys, engine starting trolleys,
                ground power units and ground test rigs: the bulk of what the unit builds, and
                why Jetsys is a ground support equipment manufacturer in India rather than a
                reseller.
              </li>
              <li>
                <Link
                  href="/products/aviation-equipment/ground-support-equipment/aircraft-looms-cables-harnesses"
                  className={linkClass}
                >
                  Aircraft looms, cables and harnesses
                </Link>{" "}
                — built to drawing or to print, tested before they close.
              </li>
            </ul>
          </section>

          <section id="faq" className="mt-12">
            <h2 className={headingClass}>Frequently asked questions</h2>
            {/* The questions are not headings: this page carries no H3s at all. */}
            <dl className="max-w-3xl mt-2">
              {faqs.map(({ question, answer, anchor }) => (
                <div key={question} className="border-t border-primary/30 py-5">
                  <dt className="font-bold text-base text-[#5C5649]">{question}</dt>
                  <dd className={`${proseClass} mt-2`}>
                    {answer}{" "}
                    <a href={anchor.href} className={linkClass}>{anchor.label}</a>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
