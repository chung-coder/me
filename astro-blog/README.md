# Blog — https://ting-chen.me/blog

Built with [AstroPaper](https://github.com/satnaing/astro-paper) 7.2.1 (MIT, see `LICENSE`).
English is the default language; Traditional Chinese lives under `/blog/zh-tw/`.

## Commands

| Command           | Action                                     |
| :---------------- | :----------------------------------------- |
| `npm install`     | Install dependencies                       |
| `npm run dev`     | Dev server at `http://localhost:4321/blog` |
| `npm run build`   | Type-check, build to `dist/`, index search |
| `npm run preview` | Serve the built site                       |

## Writing a post

Add a Markdown file per language, using the **same file name** so the language
switcher can link the two:

```text
src/content/posts/en/my-post.md      -> /blog/posts/my-post/
src/content/posts/zh-tw/my-post.md   -> /blog/zh-tw/posts/my-post/
```

```yaml
---
title: "My post"
description: "One-line summary."
pubDatetime: 2026-12-13
category: "Technology" # Life | Technology
tags: ["cloud"]
# optional: modDatetime, draft, featured, ogImage
---
```

- A post written in one language only is listed in that language only.
- A post dated in the future stays hidden until a build on or after that date.
- A new category needs a display name in each `src/i18n/lang/*.ts`.

## Where things are

| What                     | File                        |
| :----------------------- | :-------------------------- |
| Site title, social links | `astro-paper.config.ts`     |
| UI text in each language | `src/i18n/lang/`            |
| Languages and default    | `src/i18n/locales.ts`       |
| About page               | `src/content/pages/<lang>/` |
| Colours (light and dark) | `src/styles/theme.css`      |
| Logo                     | `src/assets/brand/logo.svg` |
| Favicon                  | `public/favicon.ico`        |
| Share-image colours      | `src/utils/ogBrand.ts`      |
