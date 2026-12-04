import { createClient } from "@sanity/client";
import { apiVersion, dataset, projectId } from "./env";

// Read-only client for published content. The dataset is public, so no token is
// needed (and none is shipped to the browser).
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
});
