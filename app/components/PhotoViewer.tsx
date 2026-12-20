"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Arrow } from "./Arrow";
import type { Photograph } from "../photography/photos";

type ViewerProps = {
  images: Photograph[];
  initialIndex: number;
  onClose: () => void;
};

function showViewer(dialog: HTMLDialogElement | null) {
  dialog?.showModal();
}

export function PhotoViewer({ images, initialIndex, onClose }: ViewerProps) {
  const [index, setIndex] = useState(initialIndex);
  const start = useRef<{ x: number; y: number } | null>(null);
  const photo = images[index];

  function step(by: number) {
    setIndex(i => (i + by + images.length) % images.length);
  }

  return (
    <dialog className="viewer" ref={showViewer} aria-label="Photo viewer" onClose={onClose}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}>
      <form method="dialog">
        <button className="close" aria-label="Close photo">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M3 3l18 18M3 21 21 3" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </form>
      <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
        unoptimized loading="eager"
        onTouchStart={e => {
          const { clientX: x, clientY: y } = e.touches[0];
          start.current = e.touches.length === 1 ? { x, y } : null;
        }}
        onTouchEnd={e => {
          if (!start.current) return;
          const dx = e.changedTouches[0].clientX - start.current.x;
          const dy = e.changedTouches[0].clientY - start.current.y;
          if (Math.abs(dx) > Math.max(60, Math.abs(dy))) step(dx < 0 ? 1 : -1);
          start.current = null;
        }} />
      <div className="viewer-controls switches">
        <button aria-label="Previous photo" onClick={() => step(-1)}><Arrow direction="left" /></button>
        <span aria-live="polite" aria-atomic="true">{photo.caption} <small>{index + 1} / {images.length}</small></span>
        <button aria-label="Next photo" onClick={() => step(1)}><Arrow /></button>
      </div>
    </dialog>
  );
}
