/**
 * Build-time hreflang alternate data for the sitemap.
 *
 * `@astrojs/sitemap`'s built-in `i18n` option can only group URLs that share an
 * identical path after the locale segment. That breaks in two ways for this site:
 *
 *  1. `/` and `/en/` both resolve to the default locale, so it emits two
 *     `hreflang="en"` alternates for every homepage.
 *  2. Blog posts use localized slugs, so the four locale variants of one post
 *     never group and end up with no alternates at all.
 *
 * So we build the alternate sets ourselves, mirroring exactly what
 * `src/pages/[locale]/blog/[slug].astro` passes to `Layout.astro` as
 * `hreflangUrls`, which keeps the sitemap and the HTML `<link rel="alternate">`
 * tags reciprocal.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ACTIVE_LOCALES as LOCALES, DEFAULT_LOCALE } from "./locales.mjs";

const BLOG_DIR = join("src", "content", "blog");

/** Minimal frontmatter reader — only the scalar keys we need for routing. */
function readFrontmatter(file) {
  const raw = readFileSync(file, "utf8");
  const match = raw.match(/^﻿?---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z][A-Za-z0-9_]*):\s*(.*)$/);
    if (!kv) continue;
    data[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, "");
  }
  return data;
}

/**
 * Map of blog post path -> { locale: path } for every locale.
 * Locales without a translation fall back to that locale's blog hub, matching
 * the fallback in `[slug].astro`.
 */
function buildBlogAlternates() {
  const byTranslationKey = new Map();
  const pathToKey = new Map();

  for (const name of readdirSync(BLOG_DIR)) {
    if (!name.endsWith(".md")) continue;
    const data = readFrontmatter(join(BLOG_DIR, name));
    const locale = data.locale || DEFAULT_LOCALE;
    if (data.hidden === "true" || !LOCALES.includes(locale)) continue;
    const slug = data.urlSlug || name.replace(/\.md$/, "");
    const path = `/${locale}/blog/${slug}/`;
    const key = data.translationKey || path;

    pathToKey.set(path, key);
    if (!byTranslationKey.has(key)) byTranslationKey.set(key, {});
    byTranslationKey.get(key)[locale] = path;
  }

  const alternates = new Map();
  for (const [path, key] of pathToKey) {
    const group = byTranslationKey.get(key);
    const set = {};
    for (const locale of LOCALES) {
      set[locale] = group[locale] || `/${locale}/blog/`;
    }
    alternates.set(path, set);
  }
  return alternates;
}

let blogAlternatesCache;

/**
 * Alternates for a site-relative, trailing-slashed pathname.
 * Returns `{ locale: path }` for every built locale, or `null` if the path is not
 * a localized route.
 */
export function getAlternatePaths(pathname) {
  blogAlternatesCache ??= buildBlogAlternates();

  const fromBlog = blogAlternatesCache.get(pathname);
  if (fromBlog) return fromBlog;

  const match = pathname.match(new RegExp(`^/(${LOCALES.join("|")})(/.*)$`));
  if (!match) return null;

  const rest = match[2];
  const set = {};
  for (const locale of LOCALES) set[locale] = `/${locale}${rest}`;
  return set;
}

/**
 * `links` array for a sitemap entry: one alternate per locale plus `x-default`
 * pointing at the English URL. Returns `undefined` when the URL is not localized.
 */
export function getSitemapLinks(url, site) {
  const pathname = new URL(url).pathname;
  const paths = getAlternatePaths(pathname);
  if (!paths) return undefined;

  const abs = (p) => new URL(p, site).toString();
  return [
    ...LOCALES.map((lang) => ({ lang, url: abs(paths[lang]) })),
    { lang: "x-default", url: abs(paths[DEFAULT_LOCALE]) },
  ];
}
