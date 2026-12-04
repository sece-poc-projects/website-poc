"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { urlFor } from "@/sanity/image";
import type { SanityImage } from "@/sanity/types";

type Props = {
  image: SanityImage | null | undefined;
  name: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

// Headshots are 4:5 portraits. Sanity's image CDN does the resizing and hotspot crop,
// so next/image only picks the width for each screen size.
const RATIO = 5 / 4;

export function Headshot({ image, name, sizes, className = "", priority = false }: Props) {
  const frame = `aspect-[4/5] w-full overflow-hidden bg-mist ${className}`;

  if (!image?.asset) {
    return (
      <div className={`${frame} flex flex-col items-center justify-center gap-2 border border-rule text-[#8a93ab]`}>
        <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
        </svg>
        <span className="text-sm text-muted">Photo coming soon</span>
      </div>
    );
  }

  const loader = ({ width, quality }: ImageLoaderProps) =>
    urlFor(image)
      .width(width)
      .height(Math.round(width * RATIO))
      .quality(quality ?? 75)
      .url();

  return (
    <div className={frame}>
      <Image
        loader={loader}
        src={image.asset._ref}
        alt={image.alt || `Portrait of ${name}`}
        width={800}
        height={1000}
        sizes={sizes}
        preload={priority}
        placeholder={image.lqip ? "blur" : "empty"}
        blurDataURL={image.lqip ?? undefined}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
