import { PAGE_INDEX } from "./page-index";
import { absolute } from "./site";
import { publisherRef } from "./schema-base";

/**
 * Article and Product structured data.
 *
 * SERVER ONLY. This imports the full page index, so importing it from a client
 * component would ship every page's title, description and dates to the
 * browser. Organization, BreadcrumbList and `graph` live in schema-base.ts,
 * which is client-safe.
 */

/**
 * Article for a /resources guide.
 *
 * No `author`: no guide credits a named engineer yet and there is no author
 * page to point at, and inventing one would be worse than omitting it. When a
 * real person can be linked, this is the only place it needs to be added.
 */
export function articleNode({
  route,
  headline,
  description,
  type = "Article",
}: {
  route: string;
  headline: string;
  description: string;
  /** TechArticle where the guide is genuinely technical reference material. */
  type?: "Article" | "TechArticle";
}) {
  const record = PAGE_INDEX[route];

  return {
    "@type": type,
    "@id": `${absolute(route)}#article`,
    headline,
    description,
    mainEntityOfPage: absolute(route),
    ...(record
      ? { datePublished: record.published, dateModified: record.modified }
      : {}),
    publisher: publisherRef,
  };
}

/**
 * Product for a product page. No `offers`: the site publishes no prices, and an
 * invented price or availability is a claim Google would act on.
 */
export function productNode({
  route,
  name,
  description,
  image,
}: {
  route: string;
  name: string;
  description: string;
  image?: string;
}) {
  return {
    "@type": "Product",
    "@id": `${absolute(route)}#product`,
    name,
    description,
    ...(image ? { image: absolute(image) } : {}),
    brand: publisherRef,
    manufacturer: publisherRef,
    url: absolute(route),
  };
}

/** Only for pages that really carry an FAQ block in the body. */
export function faqNode({
  route,
  entries,
}: {
  route: string;
  entries: readonly { question: string; answer: string }[];
}) {
  if (!entries.length) return null;

  return {
    "@type": "FAQPage",
    "@id": `${absolute(route)}#faq`,
    mainEntity: entries.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/**
 * AboutPage for a page under /about-us that describes the company itself.
 *
 * The name and description are read from the generated page index, so they
 * cannot drift from the page's own <title> and meta description, and the
 * subject is the sitewide Organization referenced by @id rather than a second
 * copy of it. Renders nothing for a route that is not in the index.
 *
 * No Person: the leadership page names nobody, and generating entries from the
 * /about-us team tiles would invent people. No LocalBusiness or Place either -
 * the address entity belongs to /contact-us, and two pages claiming the
 * business location splits the signal.
 */
export function aboutPageNode({ route }: { route: string }) {
  const record = PAGE_INDEX[route];
  if (!record) return null;

  return {
    "@type": "AboutPage",
    "@id": `${absolute(route)}#about`,
    name: record.label,
    description: record.description,
    url: absolute(route),
    mainEntityOfPage: absolute(route),
    about: publisherRef,
    publisher: publisherRef,
  };
}
