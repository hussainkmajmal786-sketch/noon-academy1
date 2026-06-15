"use client";

/**
 * Islamic-inspired geometric mandala. Two counter-rotating ring layers render
 * a distinctive ornamental motif. Decorative only (aria-hidden). Rotation uses
 * CSS animation, so it's auto-disabled by the global reduced-motion rule.
 */
export function Mandala({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <linearGradient id="mandala-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Outer ring — 12-point star, slow spin */}
        <g
          className="animate-spin-slow"
          style={{ transformOrigin: "100px 100px" }}
          stroke="url(#mandala-stroke)"
          fill="none"
          strokeWidth="0.8"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <polygon
              key={i}
              points="100,18 116,100 100,182 84,100"
              transform={`rotate(${i * 30} 100 100)`}
              opacity="0.5"
            />
          ))}
          <circle cx="100" cy="100" r="82" opacity="0.4" />
        </g>

        {/* Inner ring — 8-point, counter-spin */}
        <g
          className="animate-spin-slow"
          style={{ transformOrigin: "100px 100px", animationDirection: "reverse", animationDuration: "30s" }}
          stroke="url(#mandala-stroke)"
          fill="none"
          strokeWidth="0.9"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <rect
              key={i}
              x="78"
              y="78"
              width="44"
              height="44"
              transform={`rotate(${i * 22.5} 100 100)`}
              opacity="0.4"
            />
          ))}
          <circle cx="100" cy="100" r="40" opacity="0.6" />
        </g>

        {/* Core */}
        <circle cx="100" cy="100" r="6" fill="url(#mandala-stroke)" opacity="0.9" />
      </svg>
    </div>
  );
}
