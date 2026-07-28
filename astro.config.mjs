import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://tryeaseful.com",
  vite: {
    optimizeDeps: {
      include: ["@supabase/supabase-js"],
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", hr: "hr", de: "de", es: "es" },
      },
      filter: (page) => !page.includes("/billing/"),
      serialize(item) {
        const url = item.url;

        // Homepages
        if (/\/(en|hr|de|es)\/$/.test(url)) {
          return { ...item, priority: 1.0, changefreq: "weekly" };
        }
        // Pricing pages
        if (url.includes("/pricing/")) {
          return { ...item, priority: 0.8, changefreq: "monthly" };
        }
        // Blog hub pages
        if (/\/blog\/$/.test(url)) {
          return { ...item, priority: 0.6, changefreq: "weekly" };
        }
        // Individual blog posts
        if (url.includes("/blog/")) {
          return { ...item, priority: 0.8, changefreq: "monthly" };
        }
        // Privacy, terms, and other utility pages
        return { ...item, priority: 0.3, changefreq: "yearly" };
      },
    }),
  ],
});
