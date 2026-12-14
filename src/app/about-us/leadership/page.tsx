import type { Metadata } from "next";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import StickyHeader from "../../components/StickyHeader";
import JsonLd from "../../components/JsonLd";
import { aboutPageNode, faqNode } from "@/lib/structured-data";
import { graph } from "@/lib/schema-base";

const route = "/about-us/leadership";

export const metadata: Metadata = {
  title: "Jetsys Defence Leadership & Engineering Team | Aerospace & Defence",
  description:
    "The leadership & engineering team at Jetsys Defence — our directors, the disciplines behind our ground support equipment and runway spares, and how the team is organised.",
  alternates: { canonical: `https://www.jetsys.co.in${route}` },
};

// Six answers, in the order a reader asks them. Each ends on an on-page anchor,
// which is navigation rather than part of the answer, so the anchor is dropped
// from the schema text only. Answers 1 and 5 point at the same section on
// purpose, with different anchor text each time.
const faqs = [
  {
    question: "Where is Jetsys Defence based?",
    answer:
      "The registered office is in Vashi, Navi Mumbai, Maharashtra, and manufacturing runs from the company's unit at Taloja. Both sites are in the Mumbai metropolitan region.",
    anchor: { label: "Our registered office and unit", href: "#company-profile" },
  },
  {
    question: "What engineering disciplines does the team cover?",
    answer:
      "Mechanical, electrical, harness and avionics interface on the design side, with a separate test and validation bench. Each discipline maps to a product or solution line on this site.",
    anchor: { label: "Engineering disciplines", href: "#engineering-team" },
  },
  {
    question: "Who do customers contract with?",
    answer:
      "The three statutory directors on record at the Registrar of Companies, Mumbai. The board decides which programmes the company bids for and what capital goes into Taloja.",
    anchor: { label: "Who leads Jetsys Defence", href: "#leadership" },
  },
  {
    question: "What does the quality team check before dispatch?",
    answer:
      "Incoming material and bought-out items, in-process checks during assembly and wiring, and a final dispatch release. No unit ships without it.",
    anchor: { label: "Quality and approvals", href: "#quality" },
  },
  {
    question: "When was Jetsys Defence incorporated?",
    answer:
      "16 March 2021, as Jetsys Defence Private Limited, registered at the Registrar of Companies, Mumbai, under CIN U29100MH2021PTC357162.",
    anchor: { label: "Company profile", href: "#company-profile" },
  },
  {
    question: "Does Jetsys Defence hire engineers?",
    answer:
      "Yes, across the four design disciplines, the validation bench and production engineering at Taloja.",
    anchor: { label: "Engineering careers", href: "#careers" },
  },
];

// AboutPage and FAQPage only. Organization is sitewide and @id-referenced, so
// the AboutPage points at that one node rather than carrying a second copy, and
// the BreadcrumbList comes from the root layout.
//
// No Person: nobody is named on this page, and generating entries from the
// /about-us team tiles or from image filenames would invent people. No
// LocalBusiness and no Place: the address entity belongs to /contact-us, and
// two pages claiming the business location splits the signal. No Certification
// and no hasCredential: no certificate is named in the copy. No Review.
const structuredData = graph(
  aboutPageNode({ route }),
  faqNode({ route, entries: faqs.map(({ question, answer }) => ({ question, answer })) }),
);

const headingClass = "text-2xl md:text-3xl font-bold text-[#5C5649] mb-4 scroll-mt-28";
const subHeadingClass = "text-lg md:text-xl font-bold text-[#5C5649] mt-6 mb-3";
const proseClass = "font-medium text-base";
const linkClass = "text-primary underline underline-offset-2 hover:no-underline";

export default function LeadershipPage() {
  return (
    <>
      <Header />
      <StickyHeader />
      <JsonLd data={structuredData} />
      <main>
        <div className="container">
          <h1 className="text-primary text-[26px] md:text-[40px] font-extrabold uppercase mb-5 horizon">
            Jetsys Defence Leadership &amp; Engineering Team
          </h1>

          <p className={`${proseClass} max-w-3xl`}>
            The Leadership &amp; Engineering Team at Jetsys Defence is led by its three
            statutory directors, working alongside engineers in mechanical, electrical,
            harness and avionics-interface design. Together they are accountable for every
            stage of what leaves the building: the design of a tow bar or test rig, the
            build at Taloja, and the validation before dispatch. The company&rsquo;s wider
            story sits on the page{" "}
            <Link href="/about-us" className={linkClass}>about Jetsys Defence</Link>.
          </p>

          <section id="leadership" className="mt-12">
            <h2 className={headingClass}>Who leads Jetsys Defence</h2>
            <p className={`${proseClass} max-w-3xl`}>
              The leadership team at Jetsys Defence has two tiers. Three statutory directors
              hold the board of directors&rsquo; responsibilities and the company&rsquo;s
              shareholding, so who owns Jetsys Defence also governs it. The management team
              below them owns operations, quality and the Taloja unit.
            </p>

            <h3 className={subHeadingClass}>Board of directors</h3>
            <p className={`${proseClass} max-w-3xl`}>
              Three directors are on record for Jetsys Defence Private Limited at the
              Registrar of Companies, Mumbai, and they are who a customer deals with on
              anything contractual.
            </p>
            <p className={`${proseClass} max-w-3xl mt-4`}>
              The board decides what the company takes on: which programmes it bids for, what
              capital goes into Taloja, and whether a design change is accepted after
              validation starts. Engineering decisions inside a programme sit with the leads
              below.
            </p>

            <h3 className={subHeadingClass}>Functional and site heads</h3>
            <p className={`${proseClass} max-w-3xl`}>Three functions report to the board.</p>
            <ul className={`${proseClass} max-w-3xl list-disc pl-5 mt-3 space-y-2`}>
              <li>Operations — order intake, scheduling and vendor management across both sites.</li>
              <li>Quality — incoming inspection, in-process checks and the dispatch sign-off.</li>
              <li>Taloja unit — assembly, wiring and the unit&rsquo;s own maintenance.</li>
            </ul>
            <p className={`${proseClass} max-w-3xl mt-4`}>
              These are the people a customer&rsquo;s project team works with once an order is
              live, and the ones who escalate to a director when a date or specification is at
              risk.
            </p>
          </section>

          <section id="engineering-team" className="mt-12">
            <h2 className={headingClass}>Inside the Leadership &amp; Engineering Team</h2>
            <p className={`${proseClass} max-w-3xl`}>
              Four disciplines sit on the design side, each owning its drawings and its
              sign-off. What this team knows is on the record in our{" "}
              <Link href="/resources" className={linkClass}>engineering resources</Link>:
              MIL-STD-704 ground power, pitot-static calibration, squib testing.
            </p>

            <h3 className={subHeadingClass}>Engineering disciplines</h3>
            <p className={`${proseClass} max-w-3xl`}>
              Four disciplines sit on the design side, each staffed by defence and aerospace
              domain specialists.
            </p>
            <ul className={`${proseClass} max-w-3xl list-disc pl-5 mt-3 space-y-2`}>
              <li>
                Mechanical — jacks, trolleys, tow bars and test-rig frames: load paths,
                weldments and the fits that hold under tow.
              </li>
              <li>
                Electrical — ground power units, control panels and NATO cable: distribution,
                protection and panel design.
              </li>
              <li>
                Harness — aircraft looms, cables and wiring harnesses, with routing,
                terminations and build traceability.
              </li>
              <li>
                Avionics interface — air data and pitot-static test systems, squib testers
                and safe-and-arm devices, where equipment must talk to the aircraft without
                harming it.
              </li>
            </ul>

            <h3 className={subHeadingClass}>Test and validation bench</h3>
            <p className={`${proseClass} max-w-3xl`}>
              The bench runs the rigs and chambers a unit has to pass before it is signed for
              dispatch, and the same people support equipment already in service through{" "}
              <Link href="/solutions/testing-maintenance" className={linkClass}>
                testing and maintenance
              </Link>
              . That work feeds the{" "}
              <Link href="/products/aviation-equipment/ground-test-equipment" className={linkClass}>
                ground test equipment
              </Link>{" "}
              the company sells, because a rig built to test someone else&rsquo;s hardware has
              to be more accurate than the hardware.
            </p>
          </section>

          <section id="how-we-work" className="mt-12">
            <h2 className={headingClass}>How the team is organised</h2>
            <p className={`${proseClass} max-w-3xl`}>
              Our defence engineering team runs one process end to end, and every handover
              belongs to a named person. Design returns a drawing set and a bill of
              materials. Taloja builds. Quality signs the release before dispatch.
            </p>
            <p className={`${proseClass} max-w-3xl mt-4`}>
              <Link href="/solutions/indegenization" className={linkClass}>
                Indigenisation programmes
              </Link>{" "}
              begin at stage one, usually with equipment out of production. The route is the
              same across the{" "}
              <Link href="/industries" className={linkClass}>industries we serve</Link>.
            </p>
          </section>

          <section id="company-profile" className="mt-12">
            <h2 className={headingClass}>Company profile</h2>
            <p className={`${proseClass} max-w-3xl`}>
              Jetsys Defence Private Limited — written Jetsys Defence Pvt Ltd on purchase
              orders and registration documents — was incorporated on 16 March 2021 and is
              registered with the Registrar of Companies, Mumbai, under CIN
              U29100MH2021PTC357162. The registered office and headquarters are in Vashi,
              Navi Mumbai; manufacturing runs from the company&rsquo;s unit at Taloja.
            </p>
            <p className={`${proseClass} max-w-3xl mt-4`}>
              For registration details, vendor onboarding or a quotation,{" "}
              <Link href="/contact-us" className={linkClass}>get in touch</Link>.
            </p>
          </section>

          <section id="quality" className="mt-12">
            <h2 className={headingClass}>Quality and approvals</h2>
            <p className={`${proseClass} max-w-3xl`}>
              Quality at Jetsys Defence is a function with its own sign-off, not a step inside
              production. It is accountable for three gates: incoming inspection of material
              and bought-out items; in-process checks at defined points during assembly and
              wiring; and the dispatch release, without which a unit does not leave the site.
            </p>
          </section>

          <section id="what-we-deliver" className="mt-12">
            <h2 className={headingClass}>What the team delivers</h2>
            <p className={`${proseClass} max-w-3xl`}>
              Four product families come out of this team, and the capabilities behind each
              are the disciplines above.
            </p>
            <ul className={`${proseClass} max-w-3xl list-disc pl-5 mt-3 space-y-2`}>
              <li>
                <Link href="/products/aviation-equipment" className={linkClass}>
                  Aviation ground support equipment
                </Link>{" "}
                — ground support, supply, handling and test equipment, from tow bars to
                servicing trolleys.
              </li>
              <li>
                <Link href="/products/runway-spares" className={linkClass}>
                  Runway spares and airfield fittings
                </Link>{" "}
                — Mafi spares, runway lighting and airfield signboards.
              </li>
              <li>
                <Link href="/products/aircraft-spares-system" className={linkClass}>
                  Aircraft spares and systems
                </Link>{" "}
                — navy spares, aircraft hoses, engine parts and fuel system parts.
              </li>
              <li>
                <Link href="/products/airborne-raw-materials" className={linkClass}>
                  Airborne raw materials
                </Link>{" "}
                — low-carbon and carbon steel, aerospace fasteners and structural adhesives.
              </li>
            </ul>
          </section>

          <section id="careers" className="mt-12">
            <h2 className={headingClass}>Engineering careers</h2>
            <p className={`${proseClass} max-w-3xl`}>
              Recruitment runs into the four design disciplines — mechanical, electrical,
              harness and avionics interface — plus the test and validation bench and
              production engineering at Taloja.
            </p>
          </section>

          <section id="faq" className="mt-12">
            <h2 className={headingClass}>Frequently asked questions</h2>
            {/*
              The questions are not headings: this page carries four H3s, all of
              them in the two sections above, so the FAQ is a description list.
            */}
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
