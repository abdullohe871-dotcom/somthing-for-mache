"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { RotatingBadge } from "./RotatingBadge";
import { ArrowUpRight } from "./Navbar";
import { useLanguage } from "./LanguageProvider";
import { LINKS } from "@/lib/data";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SECTION_THEMES = [
  { bg: "#F6F3EB", fg: "#1A2414", dark: false, accent: "#5E7F35" },
  { bg: "#1F3017", fg: "#F6F3EB", dark: true, accent: "#F29BAE" },
  { bg: "#C84B63", fg: "#F6F3EB", dark: true, accent: "#FFF1F3" },
  { bg: "#5E7F35", fg: "#F6F3EB", dark: true, accent: "#DDE6CE" },
  { bg: "#1F3017", fg: "#F6F3EB", dark: true, accent: "#B5CF78" },
  { bg: "#F6F3EB", fg: "#1A2414", dark: false, accent: "#5E7F35" },
] as const;

const STAGE_IMAGES = [
  {
    src: "/images/premium/hero-strawberry-matcha.webp",
    alt: "Signature Iced Strawberry Matcha Latte in a crystal glass with condensation",
    label: "Iced Strawberry Matcha",
    aspect: "aspect-[3/4]",
  },
  {
    src: "/images/premium/ritual-whisk-ceremony.webp",
    alt: "Handcrafted stoneware chawan bowl, bamboo chasen whisk and ceremonial matcha powder",
    label: "Ceremonial Ritual",
    aspect: "aspect-[3/4]",
  },
  {
    src: "/images/premium/ingredients-strawberry.webp",
    alt: "Fresh glossy strawberries and ruby house strawberry puree",
    label: "Fresh Berry Puree",
    aspect: "aspect-square",
  },
  {
    src: "/images/premium/menu-matcha-tonic.webp",
    alt: "Sparkling Iced Matcha Yuzu Tonic in fluted crystal glass",
    label: "Matcha Yuzu Tonic",
    aspect: "aspect-square",
  },
  {
    src: "/images/premium/signature-bowl.webp",
    alt: "Healthy wellness matcha breakfast bowl with berries, pistachio crumble and brass spoon",
    label: "Wellness Bowls",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/premium/hero-strawberry-matcha.webp",
    alt: "Signature Iced Strawberry Matcha Latte ready to serve",
    label: "Served Daily",
    aspect: "aspect-[3/4]",
  },
] as const;

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Headline({
  tag,
  lines,
  accentIndex = -1,
  accentColor,
  className = "",
  delay = 0,
}: {
  tag: "h1" | "h2";
  lines: string[];
  accentIndex?: number;
  accentColor?: string;
  className?: string;
  delay?: number;
}) {
  const Tag = tag;
  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <motion.span
          key={index}
          className="block overflow-hidden pb-[0.08em] -mb-[0.08em]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.35 }}
        >
          <motion.span
            className="block will-change-transform"
            style={index === accentIndex && accentColor ? { color: accentColor } : undefined}
            custom={index}
            variants={{
              hidden: { y: "118%" },
              show: (i: number) => ({
                y: "0%",
                transition: { duration: 0.85, delay: delay + i * 0.08, ease: EASE },
              }),
            }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  );
}

function StepDot({
  progress,
  index,
}: {
  progress: MotionValue<number>;
  index: number;
}) {
  const center = index / 5;
  const focus = useTransform(
    progress,
    [center - 0.08, center, center + 0.08],
    [0, 1, 0]
  );
  const opacity = useTransform(focus, [0, 1], [0.3, 1]);
  const width = useTransform(focus, [0, 1], [8, 30]);
  return (
    <motion.span
      className="block h-1.5 rounded-full bg-current"
      style={{ width, opacity }}
    />
  );
}

function StageLayer({
  progress,
  index,
}: {
  progress: MotionValue<number>;
  index: number;
}) {
  const item = STAGE_IMAGES[index] ?? STAGE_IMAGES[0];
  const center = index / 5;
  const inputOpacity =
    index === 0
      ? [0, 0.06, 0.15]
      : index === 5
        ? [0.85, 0.94, 1]
        : [center - 0.14, center - 0.05, center + 0.05, center + 0.14];
  const outputOpacity =
    index === 0 ? [1, 1, 0] : index === 5 ? [0, 1, 1] : [0, 1, 1, 0];

  const inputMotion =
    index === 0 ? [0, 0.15] : index === 5 ? [0.85, 1] : [center - 0.14, center, center + 0.14];
  const outputScale =
    index === 0 ? [1, 1.05] : index === 5 ? [0.94, 1] : [0.94, 1, 1.05];
  const outputY =
    index === 0 ? [0, -18] : index === 5 ? [22, 0] : [22, 0, -18];

  const opacity = useTransform(progress, inputOpacity, outputOpacity);
  const scale = useTransform(progress, inputMotion, outputScale);
  const y = useTransform(progress, inputMotion, outputY);

  return (
    <motion.div
      style={{ opacity, scale, y }}
      className="absolute inset-0 flex items-center justify-center p-4"
    >
      <div className="studio-frame-dark relative w-full max-w-[420px] overflow-hidden rounded-[36px] border border-white/25 bg-cream/95 xl:max-w-[460px]">
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(min-width: 1280px) 460px, 420px"
            quality={90}
            loading={index === 0 ? "eager" : "lazy"}
            className="object-cover"
          />
          {/* Subtle glass specular highlight */}
          <div aria-hidden="true" className="glass-sheen pointer-events-none absolute inset-0" />
          {/* Soft ambient bottom gradient for pill readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest/45 via-forest/10 to-transparent"
          />
          <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-forest/55 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cream backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-matcha-bright" />
            {item.label}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function DesktopStage({ progress }: { progress: MotionValue<number> }) {
  const ink = useTransform(
    progress,
    [0, 0.195, 0.205, 0.795, 0.805, 1],
    ["#1A2414", "#1A2414", "#F6F3EB", "#F6F3EB", "#1A2414", "#1A2414"]
  );
  const badgeOpacity = useTransform(progress, [0.88, 0.96], [0, 1]);
  const badgeScale = useTransform(progress, [0.88, 1], [0.75, 1]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-0 z-20 hidden h-screen overflow-hidden lg:block"
    >
      <div className="absolute inset-y-0 right-0 flex w-1/2 items-center justify-center">
        {/* Decorative rotating orbit */}
        <div className="absolute left-1/2 top-1/2 aspect-square w-[min(42vw,620px)] -translate-x-1/2 -translate-y-1/2">
          <svg viewBox="0 0 600 600" className="h-full w-full animate-spin-slower">
            <motion.circle
              cx="300"
              cy="300"
              r="286"
              fill="none"
              stroke={ink}
              strokeOpacity="0.16"
              strokeWidth="1.5"
              strokeDasharray="2 12"
            />
            <motion.circle
              cx="300"
              cy="300"
              r="238"
              fill="none"
              stroke={ink}
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Soft studio ground ambient shadow */}
        <div
          aria-hidden="true"
          className="absolute bottom-[10%] left-1/2 h-14 w-[320px] -translate-x-1/2 rounded-full bg-forest/20 blur-2xl"
        />

        {/* Scroll-linked 3D studio renders */}
        <div className="animate-float relative h-[min(78vh,650px)] w-[min(44vw,520px)]">
          {STAGE_IMAGES.map((_, index) => (
            <StageLayer key={index} progress={progress} index={index} />
          ))}
        </div>

        {/* Rotating circular badge (finale) */}
        <motion.div
          style={{ opacity: badgeOpacity, scale: badgeScale }}
          className="absolute right-[5%] top-[10%] z-30 w-28 text-forest xl:w-32"
        >
          <RotatingBadge />
        </motion.div>

        {/* Step progress */}
        <motion.div
          style={{ color: ink }}
          className="absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-2.5"
        >
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <StepDot key={index} progress={progress} index={index} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export function ScrollStory() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div id="story" ref={containerRef} className="relative">
      <DesktopStage progress={scrollYProgress} />

      <div className="relative z-10 lg:-mt-[100vh]">
        {/* ---------- 0 · HERO ---------- */}
        <section
          id="top"
          data-nav-theme="light"
          className="grain relative z-10 flex min-h-[100svh] w-full items-center overflow-hidden"
          style={{ backgroundColor: SECTION_THEMES[0].bg, color: SECTION_THEMES[0].fg }}
        >
          <div className="relative z-10 flex w-full flex-col px-5 pb-20 pt-20 sm:px-10 sm:pb-16 sm:pt-28 lg:w-1/2 lg:py-24 lg:pl-[6vw] lg:pr-8 xl:pl-[7.5vw] xl:pr-12">
            <div className="mx-auto w-full max-w-[620px] lg:mx-0">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white/60 px-3.5 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-forest backdrop-blur-sm sm:gap-2.5 sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.24em]">
                  <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-matcha" />
                  {t.hero.badge}
                </span>
              </Reveal>

              <Headline
                tag="h1"
                lines={t.hero.title}
                accentIndex={1}
                accentColor={SECTION_THEMES[0].accent}
                delay={0.08}
                className="mt-4 font-display text-[clamp(2.85rem,13.5vw,4.5rem)] uppercase leading-[0.88] tracking-[-0.015em] text-forest sm:mt-6 sm:text-[clamp(3.5rem,10.2vw,9.2rem)] sm:leading-[0.86]"
              />

              <Reveal delay={0.22}>
                <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-forest/75 sm:mt-6 sm:text-base lg:text-[17px]">
                  {t.hero.subtitle}
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-6 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                  <a
                    href={LINKS.yandexEats}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-matcha px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-cream shadow-[0_16px_32px_-16px_rgba(31,48,23,0.9)] transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-matcha-bright sm:px-7 sm:py-4 sm:text-xs sm:tracking-[0.14em]"
                  >
                    {t.hero.order}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="#menu"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-forest/80 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-forest transition-all duration-300 active:scale-[0.98] hover:bg-forest hover:text-cream sm:px-7 sm:py-[14px] sm:text-xs sm:tracking-[0.14em]"
                  >
                    {t.hero.explore}
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 5v14M6 13l6 6 6-6" />
                    </svg>
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.38}>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-medium uppercase tracking-[0.15em] text-forest/55 sm:mt-7 sm:text-[10.5px] sm:tracking-[0.16em]">
                  <span>{t.hero.note}</span>
                </div>
              </Reveal>

              <Reveal delay={0.5}>
                <div className="mt-9 hidden items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-forest/50 lg:flex">
                  <span className="relative flex h-9 w-6 items-start justify-center rounded-full border border-forest/30 pt-1.5">
                    <span className="animate-scroll-hint block h-1.5 w-1.5 rounded-full bg-matcha" />
                  </span>
                  <span>{t.hero.scroll}</span>
                </div>
              </Reveal>
            </div>

            {/* Mobile Hero 3D Studio Render */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="studio-frame animate-float relative mx-auto mt-7 w-[min(78vw,290px)] overflow-hidden rounded-[28px] border border-white/65 bg-cream sm:mt-10 sm:w-[min(64vw,340px)] lg:hidden"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={STAGE_IMAGES[0].src}
                  alt={STAGE_IMAGES[0].alt}
                  fill
                  sizes="(max-width: 640px) 78vw, 340px"
                  quality={90}
                  loading="eager"
                  className="object-cover"
                />
                <div aria-hidden="true" className="glass-sheen pointer-events-none absolute inset-0" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-forest/45 to-transparent"
                />
                <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-forest/60 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-cream backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-matcha-bright" />
                  {STAGE_IMAGES[0].label}
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ---------- 1–5 · STORY SECTIONS ---------- */}
        {t.story.map((step, idx) => {
          const sectionIndex = idx + 1;
          const theme = SECTION_THEMES[sectionIndex];
          const number = `0${sectionIndex}`;
          const isFinale = sectionIndex === 5;
          const visual = STAGE_IMAGES[sectionIndex];

          return (
            <section
              key={step.kicker}
              data-nav-theme={theme.dark ? "dark" : "light"}
              className="grain relative z-10 flex min-h-fit w-full items-center overflow-hidden sm:min-h-[100svh]"
              style={{ backgroundColor: theme.bg, color: theme.fg }}
            >
              {/* Giant editorial index */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1 hidden select-none font-display text-[19vw] leading-[0.78] tracking-tight lg:block"
                style={{ color: theme.fg, opacity: 0.055 }}
              >
                {number}
              </span>

              <div className="relative z-10 flex w-full flex-col px-5 pb-14 pt-16 sm:px-10 sm:pb-20 sm:pt-28 lg:w-1/2 lg:py-24 lg:pl-[6vw] lg:pr-8 xl:pl-[7.5vw] xl:pr-12">
                <div className="mx-auto w-full max-w-[620px] lg:mx-0">
                  {/* Mobile compact step bar */}
                  <div className="mb-5 flex items-center justify-between lg:hidden">
                    <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] opacity-75">
                      <span className="inline-block h-px w-5 bg-current opacity-60" />
                      {number} / 05
                    </span>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <span
                          key={dot}
                          className={`h-1.5 rounded-full bg-current transition-all ${
                            dot === sectionIndex ? "w-6 opacity-100" : "w-1.5 opacity-30"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Mobile 3D Studio Visual */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.75, ease: EASE }}
                    className={`relative mx-auto mb-6 w-[min(78vw,300px)] sm:mb-8 sm:w-[min(64vw,340px)] lg:hidden`}
                  >
                    <div
                      className={`${
                        theme.dark ? "studio-frame-dark border-white/20" : "studio-frame border-white/60"
                      } relative overflow-hidden rounded-[26px] border bg-cream`}
                    >
                      <div className={`relative ${visual.aspect} w-full overflow-hidden`}>
                        <Image
                          src={visual.src}
                          alt={visual.alt}
                          fill
                          sizes="(max-width: 640px) 78vw, 340px"
                          quality={84}
                          className="object-cover"
                        />
                        <div aria-hidden="true" className="glass-sheen pointer-events-none absolute inset-0" />
                      </div>
                    </div>
                    {isFinale && (
                      <div className="absolute -right-3 -top-3 z-20 w-16 text-forest sm:-right-4 sm:top-0 sm:w-20">
                        <RotatingBadge />
                      </div>
                    )}
                  </motion.div>

                  <Reveal>
                    <p className="flex items-center gap-3 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] opacity-85 sm:text-[11.5px] sm:tracking-[0.26em]">
                      <span className="inline-block h-px w-6 bg-current opacity-60 sm:w-8" />
                      {step.kicker}
                    </p>
                  </Reveal>

                  <Headline
                    tag="h2"
                    lines={step.title}
                    accentIndex={step.title.length - 1}
                    accentColor={theme.accent}
                    delay={0.06}
                    className="mt-3 font-display text-[clamp(2.25rem,9.5vw,3.4rem)] uppercase leading-[0.92] tracking-[-0.01em] sm:mt-4 sm:text-[clamp(2.9rem,5.4vw,5.9rem)] sm:leading-[0.9]"
                  />

                  <Reveal delay={0.18}>
                    <p className="mt-4 max-w-md text-[14.5px] leading-relaxed opacity-90 sm:mt-6 sm:text-base lg:text-[17px]">
                      {step.body}
                    </p>
                  </Reveal>

                  <Reveal delay={0.26}>
                    <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-current/30 bg-current/[0.08] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-[2px] sm:mt-7 sm:gap-2.5 sm:px-4 sm:text-[10.5px] sm:tracking-[0.15em]">
                      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                      {step.pill}
                    </span>
                  </Reveal>

                  {isFinale && step.cta && (
                    <Reveal delay={0.34}>
                      <div className="mt-6 sm:mt-8">
                        <a
                          href="#locations"
                          className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-cream shadow-[0_16px_32px_-16px_rgba(31,48,23,0.9)] transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-matcha sm:w-auto sm:py-4"
                        >
                          {step.cta}
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      </div>
                    </Reveal>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
