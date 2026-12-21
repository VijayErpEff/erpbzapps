import Image from "next/image";
import type { Photo } from "@/lib/photos";

/** A licensed photo with an optional caption. Credits live on /credits. */
export default function PhotoFigure({
  photo,
  caption,
  className = "",
  imgClassName = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  photo: Photo;
  caption?: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <figure className={className}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        priority={priority}
        className={`block w-full object-cover bg-wash ${imgClassName}`}
      />
      {caption && <figcaption className="mt-2 text-micro text-muted">{caption}</figcaption>}
    </figure>
  );
}
