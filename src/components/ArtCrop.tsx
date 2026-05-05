import type { CSSProperties } from "react";

type ArtCropProps = {
  src: string;
  alt: string;
  position: string;
  className?: string;
};

export function ArtCrop({ src, alt, position, className = "" }: ArtCropProps) {
  return (
    <img
      className={`h-full w-full object-cover ${className}`}
      src={src}
      alt={alt}
      draggable={false}
      style={{ objectPosition: position } as CSSProperties}
    />
  );
}
