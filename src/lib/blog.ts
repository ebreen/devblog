import { getCollection, type CollectionEntry } from "astro:content";

const WORDS_PER_MINUTE = 200;
const blogMarkdownFiles = import.meta.glob("../content/blog/**/*.{md,mdx}");

export const sortBlogEntries = (entries: CollectionEntry<"blog">[]) =>
  [...entries].sort((entryA, entryB) => {
    const dateDifference = entryB.data.date.getTime() - entryA.data.date.getTime();
    if (dateDifference !== 0) {
      return dateDifference;
    }

    return entryA.id.localeCompare(entryB.id, "en");
  });

export const loadBlogEntries = async (): Promise<CollectionEntry<"blog">[]> => {
  if (Object.keys(blogMarkdownFiles).length === 0) {
    return [];
  }

  return sortBlogEntries(await getCollection("blog"));
};

export const formatBlogDate = (value: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(value);

export const getReadingTime = (entry: CollectionEntry<"blog">) => {
  const explicitReadingTime = entry.data.readingTime?.trim();
  if (explicitReadingTime) {
    return explicitReadingTime;
  }

  const body = entry.body ?? "";
  const words = body.trim().split(/\s+/u).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  return `${minutes} min read`;
};
