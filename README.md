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

## Checks

```sh
npm run check
npm run build
```
