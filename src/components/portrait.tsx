"use client";

import Image from "next/image";
import { useState } from "react";
import type { ResolvedProfile } from "@/data/types";

/** Shows the monogram if the photo cannot be loaded. */
export function Portrait({ portrait, monogram }: { portrait: ResolvedProfile["portrait"]; monogram: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-tint">
      <span aria-hidden className="absolute inset-0 grid place-items-center font-serif text-7xl text-primary/35">
        {monogram}
      </span>
      {!failed && (
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          preload
          sizes="(min-width: 1200px) 440px, (min-width: 768px) 40vw, (min-width: 480px) 440px, 100vw"
          className="object-cover"
          style={{ objectPosition: portrait.position }}
          // Catches errors that happen before React has attached its handlers.
          ref={(img) => {
            if (img?.complete && img.naturalWidth === 0) setFailed(true);
          }}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
