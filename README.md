# avior.me

Personal site of **Florian Bouillon**, a freelance full stack developer in Nantes working under the **Avior** name. Independent projects come first; his day job at Aptatio is mentioned only as background.

Built with [Astro](https://astro.build), TypeScript and Tailwind CSS. Fully static, French-only, deployed as a container behind NGINX.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Astro 7 (static output) |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite`, design tokens in `src/styles/global.css` |
| Content | Astro Content Layer (`src/content.config.ts`) with MDX/Markdown files |
| Icons | `@lucide/astro` + the inline mark in `src/components/global/Logo.astro` |
| Type | Lexend Variable (`@fontsource-variable/lexend`) |
| SEO | Canonical URLs, Open Graph, JSON-LD, `@astrojs/sitemap`, `@astrojs/rss` |
| Analytics | Plausible, proxied through NGINX (`/js/script.js`, `/api/event`) |
| Tests | Vitest (unit) and Playwright (end-to-end) |

## Getting started

Requires Node.js **22.23.4 or newer** (Node 24 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server with HMR |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run check` | Astro + TypeScript diagnostics |
| `npm run test:unit` | Vitest unit tests with coverage |
| `npm run test:e2e` | Build, then run Playwright against the preview server |
| `npm test` | Unit + end-to-end tests |
| `npm run install:test` | Install Playwright browsers (with system dependencies) |

## Structure

```
src/
├── assets/             Images imported by components/content
├── components/
│   ├── Seo.astro       Metadata, Open Graph, JSON-LD
│   └── global/         Header, footer, logo, shared UI
├── content/
│   ├── blog/           One folder per post (index.mdx)
│   ├── clients/        Client logos and links
│   └── projects/       One folder per case study (index.mdx)
├── content.config.ts   Collection schemas (Astro Content Layer)
├── data/               Site, services and about copy
├── layouts/            Base (head) and Layout (header/footer)
├── lib/                Collection helpers and pure text utilities
├── pages/              Routes
└── styles/global.css   Design tokens, base styles and components
```

Routes: `/`, `/projets`, `/projets/[slug]`, `/services`, `/blog`, `/blog/[slug]`, `/blog/tag/[tag]`, `/about`, `/contact`, `/mentions-legales`, `/cv` (private), `/rss.xml`, `/sitemap-index.xml`.

## Content

Projects, clients and posts are collections. Create a folder with an `index.mdx` (or `index.md`) and frontmatter matching the schemas in `src/content.config.ts`.

```md
---
title: 'TCGdex'
summary: 'A multilingual Pokémon TCG API.'
year: '2024'
role: 'Design & development'
stack: ['TypeScript', 'Astro', 'OpenAPI']
cover: './og.png'
featured: true
order: 1
draft: false
---
```

Images referenced from frontmatter are resolved and optimised by Astro. Drafts are excluded from lists, routes, the RSS feed and the sitemap.

## Deployment

The site is a static build served by NGINX in a container:

```bash
docker build -f Dockerfile.static -t avior.me .
docker run --rm -p 3000:3000 avior.me
```

`nginx.conf` handles clean URLs (`trailingSlash: 'never'`), security headers, compression, long-lived asset caching and the Plausible proxy. The container listens on port `3000`.

CI (`.github/workflows/build_and_check.yml`) type-checks, runs unit and end-to-end tests, builds, and publishes the image to `git.dzeio.com/avior/avior.me` on pushes and tags.

### The private CV

`/cv` is intentionally unlisted:

- `noindex, nofollow` meta tag;
- excluded from `robots.txt` crawlers, the navigation and the sitemap;
- never linked from public pages.

It is not a security boundary. To require a password, uncomment the basic-auth block in `nginx.conf` and mount an `.htpasswd` file at `/etc/nginx/.htpasswd`.

## Analytics

Plausible is loaded from the same origin through NGINX, so the Content-Security-Policy can remain `'self'`-only. No cookies or personal data are collected; see `/mentions-legales`.

## License

Text and images © Florian Bouillon, unless stated otherwise. Site content is published under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Source code is available on [GitHub](https://github.com/aviortheking/avior.me).
