import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getRelativeLocaleUrl } from "astro:i18n";
import { useTranslations } from "@/i18n";
import { localeStaticPaths, LOCALE_META, toLocale } from "@/i18n/locales";
import { getLocalePosts } from "@/utils/getLocalePosts";
import { getPostUrl } from "@/utils/getPostPaths";
import { getSortedPosts } from "@/utils/getSortedPosts";
import config from "@/config";

export const getStaticPaths = localeStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const locale = toLocale(params.locale);
  const t = useTranslations(locale);
  const posts = getSortedPosts(await getLocalePosts(locale));

  return rss({
    title: config.site.title,
    description: t.site.description,
    site: new URL(getRelativeLocaleUrl(locale, ""), config.site.url),
    customData: `<language>${LOCALE_META[locale].htmlLang}</language>`,
    items: posts.map(({ data, id, filePath }) => ({
      link: getPostUrl(id, filePath, locale),
      title: data.title,
      description: data.description,
      pubDate: new Date(data.modDatetime ?? data.pubDatetime),
    })),
  });
};
