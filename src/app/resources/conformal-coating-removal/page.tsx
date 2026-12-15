import type { Metadata } from "next";
import type { ReactNode } from "react";
import ResourceArticle from "../ResourceArticle";
import { ReferenceParagraphs, ReferenceSection } from "../ResourceReference";
import styles from "../resource-article.module.css";
import JsonLd from "../../components/JsonLd";
import CoatingRemovalSequence from "../../components/resources/diagrams/CoatingRemovalSequence";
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

const route = "/resources/conformal-coating-removal";
const canonicalUrl = `https://www.jetsys.co.in${route}`;
const overview = { id: "overview", title: "Overview" };
const breadcrumb = {
  links: [
    { href: "/", label: "Home" },
    { href: "/resources", label: "Resources" },
  ],
  current: "Conformal Coating Removal",
};

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: canonicalUrl },
};

// The one diagram is the section 2 sequence: six stages with the rework return
// from inspection to cleaning. The identification chart the standard carries is
// its own content and is deliberately not reproduced, and nothing here is traced
// or redrawn from an IPC document.
const diagrams: Record<string, ReactNode> = {
  "removal-sequence": <CoatingRemovalSequence />,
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
// No HowTo: the method, recoating and inspection sections describe what the
// IPC procedures govern and defer to a controlled copy for the procedure
// itself, so none of them is a procedure the reader performs here. No Product:
// that belongs on the coating removal machine page this page links to. No
// Certification node - the page describes IPC conformance levels and claims
// none of its own.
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

export default function ConformalCoatingRemovalPage() {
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
          className={section.id === "identification" ? styles.referenceCallout : undefined}
        />
      ))}

      <ReferenceSection section={faqSection} />
    </ResourceArticle>
  );
}
