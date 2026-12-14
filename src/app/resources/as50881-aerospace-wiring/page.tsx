import type { Metadata } from "next";
import type { ReactNode } from "react";
import ResourceArticle from "../ResourceArticle";
import { ReferenceParagraphs, ReferenceSection } from "../ResourceReference";
import styles from "../resource-article.module.css";
import JsonLd from "../../components/JsonLd";
import WiringStandardLayers from "../../components/resources/diagrams/WiringStandardLayers";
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

const route = "/resources/as50881-aerospace-wiring";
const canonicalUrl = `https://www.jetsys.co.in${route}`;
const overview = { id: "overview", title: "Overview" };
const breadcrumb = {
  links: [
    { href: "/", label: "Home" },
    { href: "/resources", label: "Resources" },
  ],
  current: "AS50881 and Aerospace Wiring",
};

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: canonicalUrl },
};

// The page carries no photographs, and no SAE figure is reproduced, traced or
// redrawn anywhere. The one diagram is the section 4 layers drawing: every
// element is a public document name and the arrangement is original. A bundle
// cross-section, a derating chart and a bend radius illustration are
// deliberately not drawn - each is only informative with the numbers on it, and
// the numbers are specification content, so sections 5 to 7 carry the reasoning
// in prose instead.
const diagrams: Record<string, ReactNode> = {
  "wiring-standard-layers": <WiringStandardLayers />,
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
// No HowTo. This page tempts a developer more than any other in the series -
// sections 5 to 12 read like installation guidance and section 12 is called
// inspection and testing - but none of it is a procedure the reader performs:
// all of it defers to the specification and to the design authority. No
// Product: this is a reference page.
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

export default function As50881AerospaceWiringPage() {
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
          className={section.id === "against-other-standards" ? styles.referenceCallout : undefined}
        />
      ))}

      <ReferenceSection section={faqSection} />
    </ResourceArticle>
  );
}
