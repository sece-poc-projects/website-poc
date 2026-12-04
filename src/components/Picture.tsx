import Image from "next/image";
import type { Img } from "@/content/home";

type Props = {
  img: Img;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

// Thin wrapper over next/image. SVG placeholders are served as-is;
// real JPG/PNG photos go through Next.js image optimisation (AVIF/WebP, resized).
export function Picture({ img, className, sizes = "100vw", priority = false }: Props) {
  return (
    <Image
      src={img.src}
      alt={img.alt}
      width={img.width}
      height={img.height}
      sizes={sizes}
      preload={priority}
      unoptimized={img.src.endsWith(".svg")}
      className={className}
    />
  );
}
