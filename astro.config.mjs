import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://tryeaseful.com",
  integrations: [sitemap()],
});
