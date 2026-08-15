import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { getSitemapLinks } from "./src/lib/sitemap-alternates.mjs";

const SITE = "https://tryeaseful.com";

export default defineConfig({
  site: SITE,
  trailingSlash: "always",
  vite: {
    optimizeDeps: {
      include: ["@supabase/supabase-js"],
    },
  },
  integrations: [
    sitemap({
      // Alternates are built by `getSitemapLinks` instead of the built-in `i18n`
      // option — see src/lib/sitemap-alternates.mjs for why.
      filter: (page) => {
        const path = new URL(page).pathname;
        // Billing is noindex and disallowed in robots.txt.
        if (path.includes("/billing/")) return false;
        // `/` 301s to `/en/`; only the canonical 200 URL belongs in the sitemap.
        if (path === "/") return false;
        return true;
      },
      serialize(item) {
        const url = item.url;
        const links = getSitemapLinks(url, SITE);
        const entry = links ? { ...item, links } : { ...item };

        // Homepages
        if (/\/(en|hr|de|es)\/$/.test(url)) {
          return { ...entry, priority: 1.0, changefreq: "weekly" };
        }
        // Pricing pages
        if (url.includes("/pricing/")) {
          return { ...entry, priority: 0.8, changefreq: "monthly" };
        }
        // Blog hub pages
        if (/\/blog\/$/.test(url)) {
          return { ...entry, priority: 0.6, changefreq: "weekly" };
        }
        // Individual blog posts
        if (url.includes("/blog/")) {
          return { ...entry, priority: 0.8, changefreq: "monthly" };
        }
        // Privacy, terms, and other utility pages
        return { ...entry, priority: 0.3, changefreq: "yearly" };
      },
    }),
  ],
});
