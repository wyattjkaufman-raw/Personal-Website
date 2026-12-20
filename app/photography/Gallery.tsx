"use client";

import Image from "next/image";
import { useState } from "react";
import { PhotoViewer } from "../components/PhotoViewer";
import { useFragment } from "../components/useFragment";
import { collections, type Photograph } from "./photos";

const all = collections.flatMap(group => group.images);
const selection = [
  "uw-player-tunnel", "space-needle-seaplane", "porsche-track-pan", "lighthouse-portrait-dance",
  "split-courtyard", "uw-quarterback-kneeling", "shoreline-friends-embrace", "blue-angels-jet",
].map(name => all.find(photo => photo.src === `/photography/${name}.jpg`)!);
const groups = [{ id: "selected", title: "Selected", images: selection }, ...collections];

export function Gallery() {
  const fragment = useFragment();
  const current = groups.find(group => group.id === fragment) ?? groups[0];
  return (
    <>
      <div className="page-heading">
        <h1>Photography</h1>
        <span>{`${all.length} photographs`}</span>
      </div>
      <nav className="filters" aria-label="Photography collections">
        {groups.map(({ id, title }) => (
          <a key={id} href={`#${id}`} aria-current={current.id === id ? "true" : undefined}>{title}</a>
        ))}
      </nav>
      <Collection key={current.id} images={current.images} />
    </>
  );
}

function Collection({ images }: { images: Photograph[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div className={images === selection ? "frames selected" : "frames"}>
        {images.map(({ src, width, height, caption, alt }, i) => (
          <button key={src} aria-label={`View ${caption}`} aria-haspopup="dialog" onClick={() => setOpen(i)}>
            <Image src={src.replace("/photography/", "/thumbs/").replace(".jpg", ".webp")}
              width={width} height={height} unoptimized alt={alt} />
          </button>
        ))}
      </div>
      {open !== null && <PhotoViewer images={images} initialIndex={open} onClose={() => setOpen(null)} />}
    </>
  );
}
