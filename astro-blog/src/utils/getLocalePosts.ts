import { getCollection, type CollectionEntry } from "astro:content";
import { toLocale, type Locale } from "@/i18n/locales";

/** Posts live in `src/content/posts/<locale>/`, so the id starts with it. */
export function getPostLocale(post: CollectionEntry<"posts">): Locale {
  return toLocale(post.id.split("/")[0]);
}

/** All posts written in `locale`, drafts included. Filter before listing. */
export function getLocalePosts(locale: Locale) {
  return getCollection("posts", post => getPostLocale(post) === locale);
}
