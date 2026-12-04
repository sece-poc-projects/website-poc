// Site-wide settings. Indexing stays OFF unless ALLOW_INDEXING=true is set
// in the hosting environment (only for the final production launch).
export const allowIndexing = process.env.ALLOW_INDEXING === "true";

export const siteUrl = process.env.SITE_URL ?? "https://www.sece.ac.in";
