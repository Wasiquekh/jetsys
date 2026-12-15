import type { Metadata } from "next";
import type { ReactNode } from "react";
import ResourceArticle from "../ResourceArticle";
import { ReferenceParagraphs, ReferenceSection } from "../ResourceReference";
import styles from "../resource-article.module.css";
import JsonLd from "../../components/JsonLd";
import CategoriesVsTailoring from "../../components/resources/diagrams/CategoriesVsTailoring";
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

const route = "/resources/do-160-environmental-testing";
const canonicalUrl = `https://www.jetsys.co.in${route}`;
const overview = { id: "overview", title: "Overview" };
const breadcrumb = {
  links: [
    { href: "/", label: "Home" },
    { href: "/resources", label: "Resources" },
  ],
  current: "DO-160 Environmental Testing",
};

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: canonicalUrl },
};

// The strictest copyright line of the five pages. No category definition, no
// category letter with its meaning, no test level, severity, duration,
// frequency range, profile, table or figure from DO-160, ED-14 or MIL-STD-810
// appears anywhere, and no MIL-STD-810 method or procedure number is given with
// its contents. The page carries no table at all, because the two exhibits a
// reader would most want - a table of sections and a table of categories - are
// precisely the standard's own content. The one diagram shows the two routes to
// a qualification statement and carries no category letter or level.
const diagrams: Record<string, ReactNode> = {
  "categories-vs-tailoring": <CategoriesVsTailoring />,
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
// No HowTo: no test procedure, level or duration appears, and the sections on
// reading a report and on qualification statements describe what to look for
// rather than a procedure to run. No Product: the page sells no equipment. No
// Certification node - the page is explicit that a test report is an input to a
// certification case and not a certificate, so claiming one in schema would
// contradict the copy.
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

export default function Do160EnvironmentalTestingPage() {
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
          className={section.id === "categories" ? styles.referenceCallout : undefined}
        />
      ))}

      <ReferenceSection section={faqSection} />
    </ResourceArticle>
  );
}
