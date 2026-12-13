import {
  defineConfig,
  envField,
  fontProviders,
  svgoOptimizer,
} from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import rehypeCallouts from "rehype-callouts";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from "@shikijs/transformers";
import { transformerFileName } from "./src/utils/transformers/fileName";
import { rehypeTableWrapper } from "./src/utils/rehypeTableWrapper";
import {
  inlineTocDeprecation,
  rehypeInlineToc,
} from "./src/utils/rehypeInlineToc";
import config from "./astro-paper.config";
import { DEFAULT_LOCALE, LOCALES, LOCALE_META } from "./src/i18n/locales";

// The `latin` subset of Google Sans Code; Chinese uses the system fallbacks.
const LATIN: [string, ...string[]] = [
  "U+0000-00FF",
  "U+0131",
  "U+0152-0153",
  "U+02BB-02BC",
  "U+02C6",
  "U+02DA",
  "U+02DC",
  "U+0304",
  "U+0308",
  "U+0329",
  "U+2000-206F",
  "U+20AC",
  "U+2122",
  "U+2191",
  "U+2193",
  "U+2212",
  "U+2215",
  "U+FEFF",
  "U+FFFD",
];

type Variant = {
  src: [string, string];
  weight: number;
  style: "normal" | "italic";
  unicodeRange: [string, ...string[]];
};

const googleSansCodeVariants = [300, 400, 500, 600, 700].flatMap(weight =>
  (["normal", "italic"] as const).map(style => {
    const file = `@fontsource/google-sans-code/files/google-sans-code-latin-${weight}-${style}`;
    return {
      src: [`${file}.woff2`, `${file}.woff`],
      weight,
      style,
      unicodeRange: LATIN,
    };
  })
) as [Variant, ...Variant[]];

export default defineConfig({
  site: config.site.url,
  // The blog is deployed under the portfolio at https://ting-chen.me/blog
  base: "/blog",
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(
          LOCALES.map(locale => [locale, LOCALE_META[locale].htmlLang])
        ),
      },
      filter: page =>
        config.features?.showArchives !== false || !/\/archives\/?$/.test(page),
    }),
    inlineTocDeprecation(),
  ],
  i18n: {
    locales: [...LOCALES],
    defaultLocale: DEFAULT_LOCALE,
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    // Deprecated: the theme no longer uses remark-toc or remark-collapse. They
    // stay in package.json so a customised config importing them still builds,
    // and are removed in v8.
    processor: unified({
      rehypePlugins: [
        rehypeHeadingIds,
        rehypeInlineToc,
        rehypeCallouts,
        rehypeTableWrapper,
      ],
    }),
    shikiConfig: {
      themes: { light: "min-light", dark: "night-owl" },
      defaultColor: false,
      wrap: false,
      transformers: [
        transformerFileName({ style: "v2", hideDot: false }),
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff({ matchAlgorithm: "v3" }),
      ],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      name: "Google Sans Code",
      cssVariable: "--font-google-sans-code",
      // Self-hosted from npm, so builds don't depend on Google Fonts.
      provider: fontProviders.local(),
      options: { variants: googleSansCodeVariants },
      fallbacks: [
        "PingFang TC",
        "Microsoft JhengHei",
        "Noto Sans TC",
        "Noto Sans CJK TC",
        "monospace",
      ],
    },
  ],
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },
  experimental: {
    svgOptimizer: svgoOptimizer(),
  },
});
