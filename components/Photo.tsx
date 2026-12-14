import type { Photo as P } from "@/lib/content";

// A stand-in photograph from Wikimedia Commons (credited once, in the footer). No caption, ever.
export default function Photo({
  photo,
  sizes,
  className = "frame__img",
}: {
  photo: P;
  sizes: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading="lazy"
      decoding="async"
      data-source="stand-in"
      data-subject="arduino"
    />
  );
}
