"use client";

import Image from "next/image";
import { useState } from "react";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

/**
 * Director/founder avatar. Renders an optimized Next.js <Image> when a photo
 * is available and loadable; otherwise gracefully falls back to the person's
 * initials — so a missing image file never breaks the layout.
 *
 * `size` is the rendered pixel box (square). Pass matching Tailwind sizing via
 * `className` for layout; `size` drives the intrinsic image dimensions.
 */
export function DirectorAvatar({
  name,
  photo,
  size = 64,
  className = "",
  textClass = "text-xl",
  priority = false,
}: {
  name: string;
  photo?: string;
  size?: number;
  className?: string;
  textClass?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const showPhoto = photo && !failed;

  return (
    <span
      className={`relative grid place-items-center overflow-hidden bg-gradient-to-br from-brand-100 to-brand-200/50 font-display font-bold text-brand-600 ${className}`}
    >
      {showPhoto ? (
        <Image
          src={photo}
          alt={`Portrait of ${name}`}
          width={size}
          height={size}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
          priority={priority}
          sizes={`${size}px`}
        />
      ) : (
        <span className={textClass} aria-label={`${name} (photo unavailable)`}>
          {initials(name)}
        </span>
      )}
    </span>
  );
}
