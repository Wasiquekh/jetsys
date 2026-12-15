/**
 * Fails the build if an unresolved placeholder or an editorial note has reached
 * the rendered content of any page in the sitemap.
 *
 * Page copy arrives here as a draft document that mixes finished prose with
 * notes to whoever publishes it - bracketed blocks awaiting a fact, "to
 * confirm" markers, instructions to write or cut a subsection. Those are meant
 * to be dropped at publication, and the failure mode is that one is not: it
 * ships, it reads as a gap in the page, and nobody notices for months. A draft
 * marker in front of a procurement reader costs more than a broken build does,
 * so it is made loud here instead.
 *
 * WHAT IS SCANNED
 *
 * Every route in the sitemap. The sitemap is generated from PAGE_INDEX in
 * src/lib/page-index.ts, so the route list is read from there rather than from
 * a second list that could drift out of step. For each route, the files that
 * actually render it: its page.tsx and the content files beside it, exactly as
 * scripts/generate-page-index.mjs defines "the route's own files". Shared
 * components are excluded, and so is editorial-notes.md - it is a record for
 * the writer, is imported by nothing, and is supposed to contain this
 * vocabulary.
 *
 * WHAT COUNTS AS RENDERED CONTENT
 *
 * String literals and JSX text, not code. A page that strips a trailing
 * cross-reference out of an FAQ answer does it with a regular expression that
 * contains two adjacent opening brackets, and a scan of the raw source would
 * fail the build on the very code that keeps the markup clean. So the source is
 * tokenised first: comments and regular expressions are dropped, string and
 * template literals are collected, and JSX text is taken from what is left.
 * That is the text a reader can actually see.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP = path.join(REPO, "src/app");
const PAGE_INDEX = path.join(REPO, "src/lib/page-index.ts");

/** Imported by nothing, and deliberately written in this vocabulary. */
const IGNORED = new Set(["editorial-notes.md"]);

/**
 * The markers, assembled from fragments so that this file can never match
 * itself if the scan is ever pointed at the scripts directory.
 */
const NEEDLES = [
  "[" + "[",
  "]" + "]",
  "[" + "To supply]",
  "[" + "To confirm",
  "[" + "To write or to cut",
  "TB" + "D",
  "TO" + "DO",
  "Note for " + "publication",
  "Editorial " + "note",
];

/** "Team member " followed by a digit - a numbered stand-in for a real name. */
const NUMBERED_PLACEHOLDER = new RegExp("Team" + " member \\d");

/**
 * A mustache template token left unreplaced, e.g. the SITE_URL token that every
 * drafted JSON-LD block carries where the live origin belongs.
 *
 * The brief asked for a bare two-character check on the opening braces. That
 * cannot be used: in TSX those two characters open an inline style object, and
 * six product pages hold their markup inside string literals, so a bare check
 * reports 65 matches on code that is already live and correct. The token shape
 * is what actually distinguishes a placeholder from a style object - braces,
 * then an upper-case identifier, then braces - and it matches nothing in the
 * repo today. Built from fragments so this file cannot match itself.
 */
const TEMPLATE_TOKEN = new RegExp("\\{" + "\\{\\s*[A-Z][A-Z0-9_]*\\s*\\}" + "\\}");

const posix = (abs) => path.relative(REPO, abs).split(path.sep).join("/");

/** Every route the sitemap lists, read from the generated index itself. */
function sitemapRoutes() {
  if (!existsSync(PAGE_INDEX)) {
    console.error(
      [
        "",
        `Cannot read ${posix(PAGE_INDEX)}.`,
        "",
        "The sitemap and this check both read the generated page index. Run",
        "`node scripts/generate-page-index.mjs` and commit the result.",
        "",
      ].join("\n"),
    );
    process.exit(1);
  }

  const source = readFileSync(PAGE_INDEX, "utf8");
  const block = source.slice(source.indexOf("export const PAGE_INDEX"));
  return [...block.matchAll(/^ {2}"([^"]+)": \{$/gm)].map((match) => match[1]);
}

/**
 * Splits a TypeScript or TSX source into the text a reader sees and the code
 * that produces it.
 *
 * Returns the contents of every string and template literal, plus the code with
 * strings, comments and regular expressions removed - which is what JSX text is
 * then read out of.
 */
function readableText(source) {
  const literals = [];
  let code = "";
  let i = 0;

  // The last significant character decides whether a slash opens a regular
  // expression or is a division. After a value - an identifier, a number, a
  // closing bracket - it is division; anywhere else it opens a regex.
  let previous = "";

  while (i < source.length) {
    const char = source[i];
    const next = source[i + 1];

    if (char === "/" && next === "/") {
      const end = source.indexOf("\n", i);
      i = end === -1 ? source.length : end;
      continue;
    }

    if (char === "/" && next === "*") {
      const end = source.indexOf("*/", i + 2);
      i = end === -1 ? source.length : end + 2;
      continue;
    }

    if (char === '"' || char === "'" || char === "`") {
      const quote = char;
      let value = "";
      i += 1;
      while (i < source.length) {
        if (source[i] === "\\") {
          value += source[i + 1] ?? "";
          i += 2;
          continue;
        }
        if (source[i] === quote) {
          i += 1;
          break;
        }
        value += source[i];
        i += 1;
      }
      literals.push(value);
      previous = quote;
      continue;
    }

    if (char === "/" && !/[\w$)\]]/.test(previous)) {
      // A regular expression literal. Skip it, character class and all.
      i += 1;
      let inClass = false;
      while (i < source.length) {
        if (source[i] === "\\") {
          i += 2;
          continue;
        }
        if (source[i] === "[") inClass = true;
        else if (source[i] === "]") inClass = false;
        else if (source[i] === "/" && !inClass) {
          i += 1;
          break;
        } else if (source[i] === "\n") break;
        i += 1;
      }
      previous = "/";
      continue;
    }

    code += char;
    if (!/\s/.test(char)) previous = char;
    i += 1;
  }

  // JSX text: what sits between an element's tags once code is all that is left.
  const jsxText = [...code.matchAll(/>([^<>{}]+)</g)].map((match) => match[1]);

  return [...literals, ...jsxText];
}

const findings = [];

for (const route of sitemapRoutes()) {
  const dir = route === "/" ? APP : path.join(APP, route.slice(1).split("/").join(path.sep));

  if (!existsSync(path.join(dir, "page.tsx"))) {
    findings.push({
      file: `${posix(dir)}/page.tsx`,
      marker: "missing",
      detail: `the sitemap lists ${route} but the route has no page.tsx`,
    });
    continue;
  }

  const files = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && !IGNORED.has(entry.name))
    .filter((entry) => /\.(ts|tsx|md|json)$/.test(entry.name))
    .map((entry) => path.join(dir, entry.name));

  for (const file of files) {
    const source = readFileSync(file, "utf8");
    const texts = /\.(ts|tsx)$/.test(file) ? readableText(source) : [source];

    for (const text of texts) {
      for (const needle of NEEDLES) {
        if (!text.includes(needle)) continue;
        const at = text.indexOf(needle);
        findings.push({
          file: posix(file),
          marker: needle,
          detail: text.slice(Math.max(0, at - 60), at + needle.length + 60).replace(/\s+/g, " ").trim(),
        });
      }

      for (const pattern of [NUMBERED_PLACEHOLDER, TEMPLATE_TOKEN]) {
      const numbered = pattern.exec(text);
      if (numbered) {
        findings.push({
          file: posix(file),
          marker: numbered[0],
          detail: text
            .slice(Math.max(0, numbered.index - 60), numbered.index + 70)
            .replace(/\s+/g, " ")
            .trim(),
        });
      }
      }
    }
  }
}

if (findings.length) {
  console.error(
    [
      "",
      `Unresolved placeholders or editorial notes in rendered page content (${findings.length}):`,
      "",
      ...findings.flatMap(({ file, marker, detail }) => [
        `  ${file}`,
        `    matched: ${marker}`,
        `    in:      ...${detail}...`,
        "",
      ]),
      "These are notes to whoever publishes the page, not page copy. Remove the",
      "marker and the block it belongs to, or supply the fact it is waiting for.",
      "",
    ].join("\n"),
  );
  process.exit(1);
}

console.log("no placeholders or editorial notes in rendered page content");
