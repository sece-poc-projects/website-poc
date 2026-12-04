import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId } from "./env";
import type { SanityImage } from "./types";

const builder = createImageUrlBuilder({ projectId, dataset });

// Builds a Sanity CDN URL cropped to the editor's hotspot, in WebP/AVIF where supported.
export function urlFor(source: SanityImage) {
  return builder.image(source).auto("format").fit("crop");
}
