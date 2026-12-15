import type { Metadata } from "next";
import type { ReactNode } from "react";
import ResourceArticle from "../ResourceArticle";
import { ReferenceParagraphs, ReferenceSection } from "../ResourceReference";
import styles from "../resource-article.module.css";
import JsonLd from "../../components/JsonLd";
import FluidCompatibilityDivide from "../../components/resources/diagrams/FluidCompatibilityDivide";
import { faqNode } from "@/lib/structured-data";
import { graph } from "@/lib/schema-base";
import {
  faqSection,
  introduction,
  metaDescription,
  metaTitle,
  sections,
  title,
} from "./article-content";

const route = "/resources/aircraft-hydraulic-system-servicing";
const canonicalUrl = `https://www.jetsys.co.in${route}`;
const overview = { id: "overview", title: "Overview" };
const breadcrumb = {
  links: [
    { href: "/", label: "Home" },
    { href: "/resources", label: "Resources" },
  ],
  current: "Aircraft Hydraulic System Servicing",
};

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: canonicalUrl },
};

// The one diagram is the section 3 compatibility divide. Every element is a
// public specification number, no fluid property value appears anywhere on it,
// and nothing is redrawn from a specification or from a fluid manufacturer's
// chart. The two exhibits a reader would most want - a fluid property table and
// a cleanliness class table - are precisely what belongs to the standards, so
// the page carries neither.
const diagrams: Record<string, ReactNode> = {
  "compatibility-divide": <FluidCompatibilityDivide />,
};

const renderDiagram = (name: string) => diagrams[name] ?? null;

const faq = faqSection.blocks.find((block) => block.kind === "faq");

// The trailing cross-reference in each answer is on-page navigation rather than
// part of the answer, so it is dropped from the schema text only.
const schemaAnswer = (answer: string) => answer.replace(/\s*\[[^\]]+\]\(#[^)]*\)\s*$/, "").trim();

// TechArticle comes from ResourceArticle via the `route` prop, which also
// supplies datePublished and dateModified from the generated page index, and
// the BreadcrumbList comes from the root layout. Only the FAQPage lives here.
//
// No HowTo: the bleeding and flushing sections describe what the operations are
// for and defer the sequence to the aircraft maintenance manual by name, so
// neither is a procedure the reader performs here. No Product: that belongs on
// the trolley pages this page links to.
const structuredData = graph(
  faq
    ? faqNode({
        route,
        entries: faq.entries.map(({ question, answer }) => ({
          question,
          answer: schemaAnswer(answer),
        })),
      })
    : null,
);

export default function AircraftHydraulicSystemServicingPage() {
  return (
    <ResourceArticle
      route={route}
      articleType="TechArticle"
      breadcrumb={breadcrumb}
      title={title}
      jumpLink={sections[0]}
      sections={sections}
      showArticleFooter={false}
    >
      <JsonLd data={structuredData} />

      <section id={overview.id} aria-label={overview.title} className={`${styles.section} ${styles.overview}`}>
        <ReferenceParagraphs paragraphs={introduction} />
      </section>

      {sections.map((section) => (
        <ReferenceSection
          key={section.id}
          section={section}
          renderDiagram={renderDiagram}
          className={section.id === "compatibility" ? styles.referenceCallout : undefined}
        />
      ))}

      <ReferenceSection section={faqSection} />
    </ResourceArticle>
  );
}
