"use client";

import { useState } from "react";
import Image from "next/image";
import { Arrow } from "./Arrow";

const peaks = [
  { id: "rainier", name: "Mount Rainier", coordinates: "46.85° N, 121.76° W" },
  { id: "baker", name: "Mount Baker", coordinates: "48.78° N, 121.82° W" },
  { id: "helens", name: "Mount St. Helens", coordinates: "46.20° N, 122.18° W" },
];

export function Peaks() {
  const [index, setIndex] = useState(0);
  const peak = peaks[index];
  function advance(step: number) {
    setIndex(i => (i + step + peaks.length) % peaks.length);
  }

  return (
    <figure className="peaks" aria-label="Washington peaks" aria-roledescription="carousel">
      <div className="terrain">
        {peaks.map(({ id, name }, i) => (
          <Image
            key={id}
            src={`/peaks/${id}.webp`}
            unoptimized
            width={1600}
            height={1200}
            alt={`${name} rendered in silver and violet points from USGS elevation data`}
            aria-hidden={i !== index}
            priority={i === 0}
          />
        ))}
      </div>
      <figcaption>
        <span className="peak-description" aria-live="polite" aria-atomic="true">
          <span>{peak.name}</span>
          <span className="coordinates">{peak.coordinates}</span>
        </span>
        <div className="switches">
          <button aria-label="Previous mountain" onClick={() => advance(-1)}><Arrow direction="left" /></button>
          <button aria-label="Next mountain" onClick={() => advance(1)}><Arrow /></button>
        </div>
      </figcaption>
    </figure>
  );
}
