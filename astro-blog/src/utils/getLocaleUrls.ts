import { getRelativeLocaleUrl } from "astro:i18n";
import { LOCALES, type Locale } from "@/i18n/locales";
import { getAssetPath, stripBase, stripLocale } from "./withBase";

/** URL of the current page in each language that has it. */
export type Translations = Partial<Record<Locale, string>>;

/**
 * Default mapping for pages that exist in every language: same path, other
 * locale prefix. Pages where that isn't guaranteed (posts, tags, pagination)
 * build their own `Translations` instead.
 */
export function getSamePathTranslations(
  pathname: string,
  locale: Locale
): Translations {
  const path = stripLocale(stripBase(pathname), locale);
  return Object.fromEntries(
    LOCALES.map(target => [target, getRelativeLocaleUrl(target, path)])
  );
}

/** `getRelativeLocaleUrl` would add a trailing slash to a file name. */
export function getRssPath(locale: Locale): string {
  return getAssetPath(locale === "en" ? "rss.xml" : `${locale}/rss.xml`);
}
