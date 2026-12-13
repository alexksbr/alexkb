# alexkb

Alex Kaserbacher's writing-first personal site, built with Astro and based on
[Astro Cactus](https://github.com/chrismwilliams/astro-theme-cactus).

## Development

```sh
npm install
npm run dev
```

The development server includes draft posts. Production builds exclude them.
Search is generated after each production build with Pagefind.

## Writing

Long-form posts live in `content/posts/`. Short notes live in
`content/notes/`. Post frontmatter follows this shape:

```yaml
---
title: "A concrete engineering title"
description: "A concise description used in feeds and metadata."
publishDate: 2026-08-27
tags:
  - ai-engineering
draft: true
---
```

Set `draft: false` or remove the field to publish a post. Tags are normalized
to lowercase and automatically receive archive pages.

## Configuration

Identity, navigation, date formatting, and code-block themes live in
`src/site.config.ts`. Set the production URL before deploying:

```sh
SITE_URL=https://your-domain.example npm run build
```

## Deployment (Cloudflare Pages)

The site is fully static, so it deploys to Cloudflare Pages with free,
automatic HTTPS:

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**, then pick this repository and the `main` branch.
2. Build settings: framework preset **Astro**, build command `npm run build`,
   output directory `dist`.
3. Add the environment variable `SITE_URL=https://your-domain.example`
   (used for canonical URLs, the sitemap, and RSS).
4. After the first deploy: project → **Custom domains** → add your domain.
   Because the zone is on Cloudflare, DNS and the TLS certificate are set up
   automatically. Add `www.` as well if you want it.
5. Recommended: **SSL/TLS** → **Edge Certificates** → enable
   **Always Use HTTPS**.

Every push to `main` triggers a new deploy; other branches get preview URLs.
The build uses Node 22 (pinned in `.node-version`).

## Checks

```sh
npm run check
npm run build
```
