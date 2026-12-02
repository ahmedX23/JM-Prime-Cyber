# JM PRIME (Astro)

Server-rendered (build-time) version of the JM PRIME site. All content is real HTML in the response; JS is only used for the mobile menu, scroll reveal, catalog filter and contact form.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm run preview
```

- Content: `src/data/site.mjs` (products, services, projects, config)
- Pages: `src/pages/*.astro` → clean URLs (`/products/`, `/about/` …)
- SEO: `src/layouts/Layout.astro` (canonical, Open Graph, Twitter, JSON-LD), sitemap via `@astrojs/sitemap`, `public/robots.txt`
- Contact form endpoint: `FORM_ACTION` in `src/pages/contact.astro`
- On-demand SSR: add an adapter (`@astrojs/node`, `@astrojs/vercel`, …) and set `output: "server"` in `astro.config.mjs`
