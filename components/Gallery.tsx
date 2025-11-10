"use client";

import Image from "next/image";

type GalleryItem = {
  src: string;
  alt?: string;
};

type Props = {
  images: GalleryItem[];
};

export default function Gallery({ images }: Props) {
  return (
    <div className="container-max">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img, i) => (
          <div
            key={i}
            className="relative aspect-[4/5] overflow-hidden rounded-lg border border-black/10 bg-neutral-100"
          >
            <Image
              src={img.src}
              alt={img.alt ?? `Image ${i + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover hover:scale-[1.015] transition duration-500"
              priority={i < 3}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
