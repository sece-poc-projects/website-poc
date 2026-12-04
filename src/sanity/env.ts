// Sanity project settings. Project ID and dataset are public values (they appear in
// every API URL), so defaults live here; override per environment if needed.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "nh24j5w4";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = "2026-02-01";

// Local/offline development only: serve sample data instead of calling Sanity.
// Never set this on Vercel.
export const useOfflineFixtures = process.env.SANITY_OFFLINE_FIXTURES === "1";
