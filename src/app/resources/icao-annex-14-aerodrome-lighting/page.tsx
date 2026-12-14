import type { Metadata } from "next";
import type { ReactNode } from "react";
import ResourceArticle from "../ResourceArticle";
import { ReferenceParagraphs, ReferenceSection } from "../ResourceReference";
import styles from "../resource-article.module.css";
import JsonLd from "../../components/JsonLd";
import AerodromeRegulatoryChain from "../../components/resources/diagrams/AerodromeRegulatoryChain";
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

const route = "/resources/icao-annex-14-aerodrome-lighting";
const canonicalUrl = `https://www.jetsys.co.in${route}`;
const overview = { id: "overview", title: "Overview" };
const breadcrumb = {
  links: [
    { href: "/", label: "Home" },
    { href: "/resources", label: "Resources" },
  ],
  current: "ICAO Annex 14 and Aerodrome Lighting",
};

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: canonicalUrl },
};

// The page carries no photographs: a standards page illustrated with product
// shots throughout reads as a catalogue with a standards headline, and no ICAO
// figure may be reproduced, redrawn or rearranged in any form. The one diagram
// is the section 15 regulatory chain - every element is a public document name
// and the arrangement is original. The section 7 runway lighting layout is not
// drawn here; table 3 carries arrangement, condition and colour instead.
const diagrams: Record<string, ReactNode> = {
  "regulatory-chain": <AerodromeRegulatoryChain />,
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
// No HowTo: section 15 describes aerodrome licensing and section 13 describes
// maintenance, and both will tempt a developer. Neither is a procedure the
// reader performs, and both defer explicitly to the regulator and the aerodrome
// manual. No Product: that belongs on the runway lights and signage pages.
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

export default function IcaoAnnex14AerodromeLightingPage() {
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
          className={section.id === "sarps" ? styles.referenceCallout : undefined}
        />
      ))}

      <ReferenceSection section={faqSection} />
    </ResourceArticle>
  );
}
