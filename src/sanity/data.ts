import { cacheLife, cacheTag } from "next/cache";
import { client } from "./client";
import { useOfflineFixtures } from "./env";
import { fixtureCards, fixturePages, fixtureProfiles } from "./fixtures";
import {
  FACULTY_BY_SLUG_QUERY,
  FACULTY_LIST_QUERY,
  FACULTY_SLUGS_QUERY,
  PAGE_QUERY,
  PAGE_SLUGS_QUERY,
} from "./queries";
import type { FacultyCard, FacultyProfile, PageDoc } from "./types";

// Faculty content is cached by Next.js and refreshed in the background at most every
// 60 seconds, so a published edit in the Studio reaches the site within about a minute.
// The "faculty" tag lets a Sanity webhook refresh it instantly later (revalidateTag).

export async function getFacultyList(): Promise<FacultyCard[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 86400 });
  cacheTag("faculty");
  if (useOfflineFixtures) return fixtureCards;
  return client.fetch<FacultyCard[]>(FACULTY_LIST_QUERY);
}

export async function getFacultySlugs(): Promise<string[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 86400 });
  cacheTag("faculty");
  if (useOfflineFixtures) return fixtureProfiles.map((p) => p.slug);
  // Bypass the CDN at build time so newly published profiles are included.
  return client.withConfig({ useCdn: false }).fetch<string[]>(FACULTY_SLUGS_QUERY);
}

export async function getFacultyBySlug(slug: string): Promise<FacultyProfile | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 86400 });
  cacheTag("faculty", `faculty:${slug}`);
  if (useOfflineFixtures) return fixtureProfiles.find((p) => p.slug === slug) ?? null;
  return client.fetch<FacultyProfile | null>(FACULTY_BY_SLUG_QUERY, { slug });
}

// Pages built in the Studio. A page can show faculty, so it also listens to the "faculty" tag.
export async function getPageSlugs(): Promise<string[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 86400 });
  cacheTag("page");
  if (useOfflineFixtures) return fixturePages.map((p) => p.slug);
  return client.withConfig({ useCdn: false }).fetch<string[]>(PAGE_SLUGS_QUERY);
}

export async function getPage(slug: string): Promise<PageDoc | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 86400 });
  cacheTag("page", `page:${slug}`, "faculty");
  if (useOfflineFixtures) return fixturePages.find((p) => p.slug === slug) ?? null;
  return client.fetch<PageDoc | null>(PAGE_QUERY, { slug });
}
