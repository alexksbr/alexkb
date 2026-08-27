import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";
import icon from "astro-icon";
import robotsTxt from "astro-robots-txt";
import { expressiveCodeOptions, siteConfig } from "./src/site.config";

export default defineConfig({
  site: process.env.SITE_URL ?? siteConfig.url,
  devToolbar: {
    enabled: false,
  },
  integrations: [
    expressiveCode(expressiveCodeOptions),
    icon(),
    sitemap(),
    mdx(),
    robotsTxt(),
  ],
  vite: {
    plugins: [tailwind()],
  },
});
