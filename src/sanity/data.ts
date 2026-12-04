import { cacheLife, cacheTag } from "next/cache";
import { client } from "./client";
import { useOfflineFixtures } from "./env";
import { fixtureCards, fixtureProfiles } from "./fixtures";
import { FACULTY_BY_SLUG_QUERY, FACULTY_LIST_QUERY, FACULTY_SLUGS_QUERY } from "./queries";
import type { FacultyCard, FacultyProfile } from "./types";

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
