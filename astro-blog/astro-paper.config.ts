import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    // The `/blog` sub-path is set by `base` in astro.config.ts.
    url: "https://ting-chen.me",
    title: "Ting-Chen Yen",
    // Translated descriptions live in src/i18n/lang/ (`site.description`).
    description:
      "Thoughts, experiences, and notes on software engineering, cloud infrastructure, and technology.",
    author: "Ting-Chen Yen",
    profile: "https://ting-chen.me",
    lang: "en",
    timezone: "Asia/Taipei",
    dir: "ltr",
  },
  posts: {
    perPage: 10,
    // The home page lists every post so the category filter covers them all.
    perIndex: 100,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github",   url: "https://github.com/chung-coder" },
    { name: "linkedin", url: "https://linkedin.com/in/tingchen-yen/" },
    { name: "mail",     url: "mailto:tingchen.yen123@gmail.com" },
  ],
  shareLinks: [
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "linkedin", url: "https://www.linkedin.com/sharing/share-offsite/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
