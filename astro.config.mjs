import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Every page is rendered to HTML on the server at build time (full SSR output,
// zero client-side rendering needed for content). To switch to on-demand SSR
// add an adapter (e.g. @astrojs/node, @astrojs/vercel) and set output: "server".
export default defineConfig({
  site: "https://jmprimecompany.vercel.app/",
  trailingSlash: "always",
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
});
