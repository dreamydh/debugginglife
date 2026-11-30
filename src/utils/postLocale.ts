import type { CollectionEntry } from "astro:content";
import { BLOG_PATH } from "@/content.config";

export type SupportedLocale = "en" | "ko";

/**
 * Determines a post's locale from its directory under `src/content/posts/`.
 * Files inside `src/content/posts/ko/` belong to `"ko"`; all other posts belong to `"en"`.
 */
export function getPostLocale(
  post: Pick<CollectionEntry<"posts">, "id" | "filePath">
): SupportedLocale {
  const normalizedPath = post.filePath?.replace(/\\/g, "/") ?? "";
  if (
    normalizedPath.includes(`${BLOG_PATH}/ko/`) ||
    post.id.startsWith("ko/")
  ) {
    return "ko";
  }
  return "en";
}

export function filterPostsByLocale(
  posts: CollectionEntry<"posts">[],
  locale: string
): CollectionEntry<"posts">[] {
  const target: SupportedLocale = locale === "ko" ? "ko" : "en";
  return posts.filter(post => getPostLocale(post) === target);
}
