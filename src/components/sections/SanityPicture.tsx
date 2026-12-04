"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { urlFor } from "@/sanity/image";
import type { SanityPictureSource } from "@/sanity/types";

type Props = {
  image: SanityPictureSource;
  /** Width / height, for example 16 / 9. The editor's hotspot decides the crop. */
  ratio: number;
  sizes: string;
  className?: string;
  priority?: boolean;
};

// Sanity's image CDN resizes and crops; next/image only picks the width per screen.
export function SanityPicture({ image, ratio, sizes, className = "", priority = false }: Props) {
  if (!image?.asset) return null;
  const loader = ({ width, quality }: ImageLoaderProps) =>
    urlFor(image)
      .width(width)
      .height(Math.round(width / ratio))
      .quality(quality ?? 75)
      .url();

  return (
    <Image
      loader={loader}
      src={image.asset._ref}
      alt={image.alt ?? ""}
      width={1600}
      height={Math.round(1600 / ratio)}
      sizes={sizes}
      preload={priority}
      placeholder={image.lqip ? "blur" : "empty"}
      blurDataURL={image.lqip ?? undefined}
      className={`h-auto w-full object-cover ${className}`}
    />
  );
}
