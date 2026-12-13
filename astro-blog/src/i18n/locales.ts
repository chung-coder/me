/** Single source of truth for the languages the blog is published in. */
export const LOCALES = ["en", "zh-tw"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_META: Record<
  Locale,
  { htmlLang: string; ogLocale: string; label: string; short: string }
> = {
  en: { htmlLang: "en", ogLocale: "en_US", label: "English", short: "EN" },
  "zh-tw": {
    htmlLang: "zh-TW",
    ogLocale: "zh_TW",
    label: "繁體中文",
    short: "中文",
  },
};

export const isLocale = (value: string | undefined): value is Locale =>
  LOCALES.includes(value as Locale);

export const toLocale = (value: string | undefined): Locale =>
  isLocale(value) ? value : DEFAULT_LOCALE;

/** Value for the `[...locale]` route segment: English has no URL prefix. */
export const localeParam = (locale: Locale): string | undefined =>
  locale === DEFAULT_LOCALE ? undefined : locale;

export const localeStaticPaths = () =>
  LOCALES.map(locale => ({ params: { locale: localeParam(locale) } }));
