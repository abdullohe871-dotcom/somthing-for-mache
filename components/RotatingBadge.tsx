"use client";

import { useId } from "react";

interface RotatingBadgeProps {
  className?: string;
}

const RING_TEXT = "GOOD ENERGY ONLY • TASHKENT • GOOD ENERGY ONLY • TASHKENT • ";

export function RotatingBadge({ className = "" }: RotatingBadgeProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pathId = `${uid}-badge-circle`;

  return (
    <div className={`relative aspect-square select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <path
            id={pathId}
            d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
          />
        </defs>
        <g className="animate-spin-ring" style={{ transformOrigin: "100px 100px" }}>
          <text
            fill="currentColor"
            style={{
              fontFamily: "var(--font-oswald), 'Arial Narrow', sans-serif",
              fontSize: "12.2px",
              fontWeight: 600,
              letterSpacing: "1.9px",
            }}
          >
            <textPath href={`#${pathId}`} startOffset="0">
              {RING_TEXT}
            </textPath>
          </text>
        </g>
      </svg>
      <img
        src="/logo/matcha_club_logo_badge.svg"
        alt=""
        width={300}
        height={300}
        className="absolute left-1/2 top-1/2 w-[54%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_12px_22px_rgba(31,48,23,0.28)]"
      />
    </div>
  );
}
