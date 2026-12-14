import type { Metadata } from "next";
import type { ReactNode } from "react";
import ResourceArticle from "@/app/resources/ResourceArticle";
import { ReferenceParagraphs, ReferenceSection } from "@/app/resources/ResourceReference";
import styles from "@/app/resources/resource-article.module.css";
import JsonLd from "@/app/components/JsonLd";
import ProductJsonLd from "@/app/components/ProductJsonLd";
import MeasurementPoint from "@/app/components/resources/diagrams/MeasurementPoint";
import { faqNode } from "@/lib/structured-data";
import { graph } from "@/lib/schema-base";
import {
  faqSection,
  introduction,
  metaDescription,
  metaTitle,
  sections,
  title,
} from "./product-content";

const route = "/products/aviation-equipment/ground-supply-equipment/ground-power-unit";
const overview = { id: "overview", title: "Overview" };

// Home > Products > Aviation Equipment > Ground Supply Equipment > Ground Power
// Unit, unchanged from the page this rewrite replaces.
const breadcrumb = {
  links: [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/products/aviation-equipment", label: "Aviation Equipment" },
    { href: "/products/aviation-equipment/ground-supply-equipment", label: "Ground Supply Equipment" },
  ],
  current: "Ground Power Unit",
};

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: `https://www.jetsys.co.in${route}` },
};

// One diagram: the section 6 measurement-point drawing, which is the one the
// page's argument rests on. The section 3 block diagram and the section 13
// selection aid are not drawn here.
const diagrams: Record<string, ReactNode> = {
  "measurement-point": <MeasurementPoint />,
};

const renderDiagram = (name: string) => diagrams[name] ?? null;

const faq = faqSection.blocks.find((block) => block.kind === "faq");

// The trailing cross-reference in each answer is on-page navigation rather than
// part of the answer, so it is dropped from the schema text only. Answers that
// end on a link to another page keep their text intact.
const schemaAnswer = (answer: string) => answer.replace(/\s*\[[^\]]+\]\(#[^)]*\)\s*$/, "").trim();

// Product and FAQPage. The Product node reads its name and description from the
// generated page index, so they cannot drift from this page's own title and
// meta description, and the BreadcrumbList comes from the root layout.
//
// No offers: this is quote-based B2B equipment, so there is no price and no
// stock status to declare, and an invented price or availability value would be
// a factual claim in machine-readable form. No Article: the Resources guides
// take Article because they explain a subject; this page describes a thing
// supplied. No HowTo: section 13 is a set of inputs to gather rather than steps
// to perform, and section 15 defers to the unit's manual throughout.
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

export default function GroundPowerUnitPage() {
  return (
    <ResourceArticle
      breadcrumb={breadcrumb}
      category="Ground Supply Equipment"
      title={title}
      heroImage="/images/Ground Power Unit.png"
      heroVariant="equipment-photo"
      jumpLink={sections[0]}
      sections={sections}
      showArticleFooter={false}
    >
      <ProductJsonLd route={route} />
      <JsonLd data={structuredData} />

      <section id={overview.id} aria-label={overview.title} className={`${styles.section} ${styles.overview}`}>
        <ReferenceParagraphs paragraphs={introduction} />
      </section>

      {sections.map((section) => (
        <ReferenceSection
          key={section.id}
          section={section}
          renderDiagram={renderDiagram}
          className={section.id === "power-quality" ? styles.referenceCallout : undefined}
        />
      ))}

      <ReferenceSection section={faqSection} />
    </ResourceArticle>
  );
}
