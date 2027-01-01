"use client";

import { useEffect, useId } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "framer-motion";

export type LevelInput = number | MotionValue<number>;

export interface CupLevels {
  berry: LevelInput;
  milk: LevelInput;
  matcha: LevelInput;
  label: LevelInput;
  finish: LevelInput;
  tray: LevelInput;
  whisk: LevelInput;
}

interface CupVisualProps {
  levels: CupLevels;
  /** Outline / linework colour — light on dark sections, dark on light sections. */
  ink: string | MotionValue<string>;
  className?: string;
  /** Decorative description for screen readers; pass "" to hide (decorative). */
  ariaLabel?: string;
}

const BOTTOM = 480;
const BERRY_H = 100;
const MILK_H = 114;
const MATCHA_H = 116;

/** Half-width of the cup interior at a given y coordinate. */
function halfW(y: number): number {
  return Math.max(58, 113 - (y - 132) * (38 / 334));
}

/**
 * Accepts either a scroll-linked MotionValue or a static number so the same
 * artwork can be driven by the sticky scroll story (desktop) or rendered as
 * a static stage illustration per section (mobile).
 */
function useLevel(input: LevelInput): MotionValue<number> {
  const fallback = useMotionValue(typeof input === "number" ? input : 0);
  useEffect(() => {
    if (typeof input === "number") fallback.set(input);
  }, [input, fallback]);
  return typeof input === "number" ? fallback : input;
}

export function CupVisual({ levels, ink, className = "", ariaLabel = "" }: CupVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${uid}-${name})`;

  const berry = useLevel(levels.berry);
  const milk = useLevel(levels.milk);
  const matcha = useLevel(levels.matcha);
  const label = useLevel(levels.label);
  const finish = useLevel(levels.finish);
  const tray = useLevel(levels.tray);
  const whisk = useLevel(levels.whisk);

  // Berry layer
  const bH = useTransform(berry, (v) => Math.min(1, Math.max(0, v)) * BERRY_H);
  const berryY = useTransform(bH, (h) => BOTTOM - h);
  const berryRx = useTransform(berryY, (y) => halfW(y));
  const berryOpacity = useTransform(berry, (v) => (v > 0.004 ? 1 : 0));
  const berryBitsOpacity = useTransform(berry, [0.55, 0.95], [0, 1]);

  // Milk layer — sits on top of the berry layer
  const mH = useTransform(milk, (v) => Math.min(1, Math.max(0, v)) * MILK_H);
  const milkY = useTransform([bH, mH], (latest: number[]) => BOTTOM - latest[0] - latest[1]);
  const milkRx = useTransform(milkY, (y) => halfW(y));
  const milkOpacity = useTransform(milk, (v) => (v > 0.004 ? 1 : 0));
  const swirlOpacity = useTransform(milk, [0.06, 0.4], [0, 0.75]);
  const iceOpacity = useTransform(milk, [0.26, 0.72], [0, 1]);
  const iceY = useTransform(milk, [0, 1], [28, 0]);

  // Matcha layer — floats on top of the milk
  const tH = useTransform(matcha, (v) => Math.min(1, Math.max(0, v)) * MATCHA_H);
  const matchaY = useTransform(
    [bH, mH, tH],
    (latest: number[]) => BOTTOM - latest[0] - latest[1] - latest[2]
  );
  const matchaRx = useTransform(matchaY, (y) => halfW(y));
  const matchaOpacity = useTransform(matcha, (v) => (v > 0.004 ? 1 : 0));
  const foamOpacity = useTransform(matcha, [0.45, 0.9], [0, 1]);

  // Pouring streams
  const berryStream = useTransform(berry, [0, 0.05, 0.9, 1], [0, 1, 1, 0]);
  const milkStream = useTransform(milk, [0, 0.05, 0.9, 1], [0, 1, 1, 0]);
  const matchaStream = useTransform(matcha, [0, 0.05, 0.9, 1], [0, 1, 1, 0]);

  // Hero props & finale props
  const whiskOpacity = useTransform(whisk, (v) => Math.min(1, Math.max(0, v)));
  const whiskX = useTransform(whisk, (v) => (1 - Math.min(1, Math.max(0, v))) * 28);

  const labelOpacity = useTransform(label, [0, 0.45], [0, 1]);
  const labelY = useTransform(label, [0, 1], [12, 0]);
  const finishOpacity = useTransform(finish, (v) => Math.min(1, Math.max(0, v)));
  const trayOpacity = useTransform(tray, [0, 0.55], [0, 1]);
  const trayY = useTransform(tray, [0, 1], [34, 0]);
  const shadowOpacity = useTransform(tray, [0, 0.3, 1], [0.1, 0.16, 0.2]);

  const cupBody =
    "M 162 130 L 208 470 Q 210 486 228 486 L 332 486 Q 350 486 352 470 L 398 130";

  return (
    <svg
      viewBox="0 0 560 640"
      role={ariaLabel ? "img" : "presentation"}
      aria-label={ariaLabel || undefined}
      aria-hidden={ariaLabel ? undefined : true}
      className={`h-auto w-full overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id={id("berryGrad")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E5728A" />
          <stop offset="0.55" stopColor="#C84B63" />
          <stop offset="1" stopColor="#A62F49" />
        </linearGradient>
        <linearGradient id={id("milkGrad")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF7" />
          <stop offset="1" stopColor="#F4E9D6" />
        </linearGradient>
        <linearGradient id={id("matchaGrad")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FB050" />
          <stop offset="0.45" stopColor="#6C8F3C" />
          <stop offset="1" stopColor="#4C6B2A" />
        </linearGradient>
        <linearGradient id={id("glassGrad")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.26" />
        </linearGradient>
        <linearGradient id={id("powderGrad")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A9C468" />
          <stop offset="1" stopColor="#5E7F35" />
        </linearGradient>
        <linearGradient id={id("bambooGrad")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E3C79A" />
          <stop offset="0.55" stopColor="#CFAE76" />
          <stop offset="1" stopColor="#B6925A" />
        </linearGradient>
        <linearGradient id={id("woodGrad")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C79A63" />
          <stop offset="1" stopColor="#8E6438" />
        </linearGradient>
        <pattern
          id={id("strawPattern")}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(36)"
        >
          <rect width="16" height="16" fill="#F6F3EB" />
          <rect width="16" height="6" y="0" fill="#7A9A45" />
          <rect width="16" height="2" y="11" fill="#5E7F35" opacity="0.55" />
        </pattern>

        {/* Liquid stays inside the cup walls */}
        <clipPath id={id("cupClip")}>
          <path d="M 168 132 L 212 466 Q 214 480 232 480 L 328 480 Q 346 480 348 466 L 392 132 Z" />
          <ellipse cx="280" cy="130" rx="113" ry="17" />
        </clipPath>
      </defs>

      {/* Soft ground shadow */}
      <motion.ellipse
        cx="280"
        cy="534"
        rx="132"
        ry="16"
        fill="#1F3017"
        style={{ opacity: shadowOpacity }}
      />

      {/* Wooden serving tray (finale) */}
      <motion.g style={{ opacity: trayOpacity, y: trayY }}>
        <path
          d="M 118 496 L 118 508 Q 118 528 142 528 L 418 528 Q 442 528 442 508 L 442 496 Z"
          fill={url("woodGrad")}
        />
        <ellipse cx="280" cy="496" rx="162" ry="14" fill="#D2A872" />
        <ellipse cx="280" cy="497" rx="144" ry="9" fill="#B88A56" opacity="0.55" />
        <path
          d="M 140 520 Q 280 532 420 520"
          fill="none"
          stroke="#7A5430"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Straw — sits behind the liquid, so it reads as submerged */}
      <g transform="rotate(9 330 180)">
        <rect
          x="322"
          y="44"
          width="16"
          height="310"
          rx="8"
          fill={url("strawPattern")}
        />
        <rect
          x="322"
          y="44"
          width="16"
          height="310"
          rx="8"
          fill="none"
          stroke={typeof ink === "string" ? ink : "#1F3017"}
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
      </g>

      {/* Glass back */}
      <path d={cupBody} fill="#FFFFFF" fillOpacity="0.16" />

      {/* ---- Liquid layers ---- */}
      <g clipPath={url("cupClip")}>
        {/* Strawberry puree */}
        <motion.g style={{ opacity: berryOpacity }}>
          <motion.rect
            x="140"
            width="280"
            y={berryY}
            height={bH}
            fill={url("berryGrad")}
          />
          <motion.ellipse cx="280" cy={berryY} rx={berryRx} ry="7" fill="#E5728A" />
          <motion.g style={{ opacity: berryBitsOpacity }}>
            <ellipse cx="236" cy="450" rx="9" ry="6" fill="#9E2A44" transform="rotate(-22 236 450)" />
            <circle cx="302" cy="442" r="6" fill="#F4A6B4" />
            <ellipse cx="270" cy="464" rx="7" ry="4.5" fill="#A62F49" />
            <circle cx="326" cy="461" r="5" fill="#B23550" />
            <ellipse cx="214" cy="468" rx="6" ry="4" fill="#B23550" />
            <circle cx="258" cy="436" r="2" fill="#F6D2D9" />
            <circle cx="312" cy="470" r="2" fill="#F6D2D9" />
            <circle cx="228" cy="474" r="1.8" fill="#F6D2D9" />
          </motion.g>
        </motion.g>

        {/* Oat / almond milk */}
        <motion.g style={{ opacity: milkOpacity }}>
          <motion.rect x="140" width="280" y={milkY} height={mH} fill={url("milkGrad")} />
          {/* Creamy swirl softening the berry boundary */}
          <motion.ellipse
            cx="280"
            cy={berryY}
            rx={berryRx}
            ry="11"
            fill="#F6E9D8"
            style={{ opacity: swirlOpacity }}
          />
          <motion.ellipse cx="280" cy={milkY} rx={milkRx} ry="7" fill="#FFFDF8" />
        </motion.g>

        {/* Ice cubes */}
        <motion.g style={{ opacity: iceOpacity, y: iceY }}>
          <g transform="rotate(-8 306 286)">
            <rect x="288" y="268" width="36" height="34" rx="8" fill="#FFFFFF" fillOpacity="0.5" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
            <path d="M 297 276 L 297 284" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <g transform="rotate(8 250 284)">
            <rect x="230" y="266" width="40" height="36" rx="8" fill="#FFFFFF" fillOpacity="0.48" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
            <path d="M 239 274 L 239 284" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <g transform="rotate(-14 222 320)">
            <rect x="198" y="298" width="46" height="42" rx="9" fill="#FFFFFF" fillOpacity="0.5" stroke="#FFFFFF" strokeOpacity="0.88" strokeWidth="2" />
            <path d="M 208 308 L 208 320" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 214 308 L 228 308" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <g transform="rotate(13 276 334)">
            <rect x="253" y="312" width="44" height="40" rx="9" fill="#FFFFFF" fillOpacity="0.46" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
            <path d="M 263 322 L 263 334" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </motion.g>

        {/* Ceremonial matcha */}
        <motion.g style={{ opacity: matchaOpacity }}>
          <motion.rect x="140" width="280" y={matchaY} height={tH} fill={url("matchaGrad")} />
          <motion.ellipse cx="280" cy={matchaY} rx={matchaRx} ry="7" fill="#A9C468" />
          <motion.g style={{ opacity: foamOpacity }}>
            <circle cx="262" cy="162" r="2.4" fill="#C9DD92" />
            <circle cx="288" cy="158" r="1.8" fill="#C9DD92" />
            <circle cx="302" cy="164" r="1.4" fill="#C9DD92" />
            <circle cx="244" cy="160" r="1.3" fill="#C9DD92" />
          </motion.g>
        </motion.g>
      </g>

      {/* ---- Glass front ---- */}
      <path d={cupBody} fill={url("glassGrad")} />
      <motion.path d={cupBody} fill="none" stroke={ink} strokeWidth="3.4" strokeLinejoin="round" />
      <motion.ellipse
        cx="280"
        cy="130"
        rx="118"
        ry="20"
        fill="#FFFFFF"
        fillOpacity="0.2"
        stroke={ink}
        strokeWidth="3.4"
      />

      {/* Glass shine streaks */}
      <g clipPath={url("cupClip")}>
        <path
          d="M 196 170 L 230 448"
          stroke="#FFFFFF"
          strokeOpacity="0.36"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M 356 192 L 342 322"
          stroke="#FFFFFF"
          strokeOpacity="0.26"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>

      {/* Cup label */}
      <motion.g style={{ opacity: labelOpacity, y: labelY }}>
        <rect
          x="206"
          y="302"
          width="148"
          height="76"
          rx="14"
          fill="#F6F3EB"
          stroke="#1F3017"
          strokeOpacity="0.14"
          strokeWidth="1.5"
        />
        <text
          x="280"
          y="330"
          textAnchor="middle"
          fontFamily="var(--font-oswald), 'Arial Narrow', sans-serif"
          fontWeight="600"
          fontSize="23"
          letterSpacing="2.5"
          fill="#1F3017"
        >
          MATCHA
        </text>
        <text
          x="280"
          y="351"
          textAnchor="middle"
          fontFamily="var(--font-oswald), 'Arial Narrow', sans-serif"
          fontWeight="600"
          fontSize="23"
          letterSpacing="2.5"
          fill="#1F3017"
        >
          CLUB
        </text>
        <line x1="244" y1="359" x2="316" y2="359" stroke="#5E7F35" strokeWidth="1.2" opacity="0.7" />
        <text
          x="280"
          y="371"
          textAnchor="middle"
          fontFamily="var(--font-inter), sans-serif"
          fontWeight="600"
          fontSize="6.4"
          letterSpacing="1.7"
          fill="#5E7F35"
        >
          BY MARI WELLNESS
        </text>
      </motion.g>

      {/* Condensation droplets */}
      <motion.g style={{ opacity: finishOpacity }}>
        <g fill="#FFFFFF" fillOpacity="0.8" stroke="#1F3017" strokeOpacity="0.12" strokeWidth="1">
          <circle cx="180" cy="252" r="4" />
          <circle cx="190" cy="332" r="3" />
          <ellipse cx="184" cy="400" rx="4.5" ry="5.5" />
          <circle cx="372" cy="242" r="3.4" />
          <ellipse cx="367" cy="318" rx="4" ry="5" />
          <circle cx="356" cy="408" r="3.2" />
          <circle cx="338" cy="214" r="2.6" />
        </g>
        <path
          d="M 190 336 L 190 356"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 367 323 L 367 344"
          stroke="#FFFFFF"
          strokeOpacity="0.5"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </motion.g>

      {/* ---- Pouring streams (drawn over the cup) ---- */}
      <motion.g style={{ opacity: berryStream }}>
        <motion.line
          x1="290"
          y1="8"
          x2="282"
          y2={berryY}
          stroke="#D95B74"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <motion.line
          x1="286"
          y1="12"
          x2="280"
          y2={berryY}
          stroke="#F29BAE"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
      </motion.g>
      <motion.g style={{ opacity: milkStream }}>
        <motion.line
          x1="290"
          y1="8"
          x2="281"
          y2={milkY}
          stroke="#F3E7D2"
          strokeWidth="13"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <motion.line
          x1="291"
          y1="8"
          x2="282"
          y2={milkY}
          stroke="#FFFDF6"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </motion.g>
      <motion.g style={{ opacity: matchaStream }}>
        <motion.line
          x1="290"
          y1="8"
          x2="282"
          y2={matchaY}
          stroke="#7FA044"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <motion.line
          x1="286"
          y1="12"
          x2="280"
          y2={matchaY}
          stroke="#B5CF78"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
      </motion.g>

      {/* ---- Hero accents: bamboo chasen & matcha spoon ---- */}
      <motion.g style={{ opacity: whiskOpacity, x: whiskX }}>
        {/* Chasen head */}
        <path
          d="M 452 448 C 448 392 460 338 486 312 C 512 338 524 392 520 448 Z"
          fill="#D9B98A"
          fillOpacity="0.16"
          stroke="#C79F66"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <g fill="none" stroke="#C79F66" strokeWidth="2.6" strokeLinecap="round">
          <path d="M 460 446 C 458 402 468 344 486 314" />
          <path d="M 472 446 C 470 400 476 344 486 314" />
          <path d="M 486 446 L 486 314" />
          <path d="M 500 446 C 502 400 496 344 486 314" />
          <path d="M 512 446 C 514 402 504 344 486 314" />
          <path d="M 466 440 C 468 392 478 342 490 320" />
          <path d="M 506 440 C 504 392 494 342 482 320" />
        </g>
        {/* Thread binding */}
        <rect x="462" y="434" width="48" height="11" rx="5" fill="#8A6A3F" opacity="0.85" />
        {/* Handle */}
        <rect
          x="472"
          y="446"
          width="28"
          height="94"
          rx="10"
          fill={url("bambooGrad")}
          stroke="#B6925A"
          strokeWidth="2.4"
        />
        <path
          d="M 477 470 H 495 M 477 486 H 495 M 477 502 H 495"
          stroke="#A07C4A"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.g>

      <motion.g style={{ opacity: whiskOpacity, x: whiskX }}>
        {/* Spoon handle */}
        <path
          d="M 96 462 L 140 378"
          stroke="#C9AE7C"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M 96 462 L 140 378"
          stroke="#E9D9BC"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Spoon bowl */}
        <g transform="rotate(-18 70 470)">
          <ellipse cx="70" cy="470" rx="36" ry="22" fill="#E9D9BC" stroke="#C9AE7C" strokeWidth="3" />
          <ellipse cx="70" cy="472" rx="27" ry="14" fill="#D9C29B" />
          {/* Matcha powder mound */}
          <path
            d="M 46 468 Q 54 444 70 448 Q 84 436 96 456 Q 102 468 90 476 Q 68 484 46 468 Z"
            fill={url("powderGrad")}
          />
          <path
            d="M 56 462 Q 66 450 78 454"
            fill="none"
            stroke="#C4DB8E"
            strokeOpacity="0.6"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="54" cy="440" r="2" fill="#7A9A45" />
          <circle cx="88" cy="432" r="1.6" fill="#7A9A45" />
          <circle cx="72" cy="428" r="1.3" fill="#8FB050" />
          <circle cx="98" cy="444" r="1.4" fill="#8FB050" />
        </g>
      </motion.g>
    </svg>
  );
}
