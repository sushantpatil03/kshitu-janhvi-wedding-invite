"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { InviteContent } from "@/data/locales";
import ganpatiImg from "@/data/img/ganpati-bappa-transperent-bg.png";
import { ToranGarland } from "./ToranGarland";
import { SwayingLanterns } from "./SwayingLanterns";
import { FallingPetals } from "./FallingPetals";

interface HeroProps {
  content: InviteContent;
  guestName: string | null;
  revealed: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ content, guestName, revealed }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const isMarathi = content.lang === "mr";

  const item = (delay: number) =>
    prefersReduced
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 16 },
          animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
          transition: { duration: 0.75, delay, ease: EASE },
        };

  return (
    <header className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#7d2a49_0%,#5c1a33_54%,#3e0f22_100%)] px-6 pb-16 pt-24 text-center text-cream">
      <ToranGarland />
      <SwayingLanterns />
      <FallingPetals count={10} />

      <div className="relative z-20 flex max-w-md flex-col items-center">
        {/* Ganpati Bappa with soft golden halo */}
        <motion.div
          {...item(0.08)}
          className="relative mb-3 flex items-center justify-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(251,210,122,0.42)_0%,rgba(232,163,61,0.12)_58%,transparent_75%)] blur-lg sm:h-44 sm:w-44"
          />
          <Image
            src={ganpatiImg}
            alt="Lord Ganesha"
            priority
            sizes="(max-width: 640px) 136px, 160px"
            className="relative h-34 w-34 object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.42)] sm:h-40 sm:w-40"
          />
        </motion.div>

        {/* Blessing */}
        <motion.p
          {...item(0.22)}
          className="font-marathi text-base tracking-[0.06em] text-gold-soft/95 sm:text-lg"
        >
          {content.blessing}
        </motion.p>

        {/* Personalized greeting + invite line */}
        <motion.div {...item(0.4)} className="mt-4 space-y-2">
          {guestName && (
            <p className="font-serif-editorial mb-1 text-2xl font-medium italic text-gold-soft sm:text-3xl">
              {content.hero.dearPrefix} {guestName},
            </p>
          )}
          <p className="mx-auto max-w-[19rem] px-2 text-sm leading-relaxed tracking-wide text-pretty text-cream/85 sm:max-w-sm sm:text-base">
            {content.hero.inviteLine}
          </p>
        </motion.div>

        {/* Couple names */}
        <div className="my-6 flex flex-col items-center">
          <motion.h1
            {...item(0.58)}
            className={`font-couple text-cream drop-shadow-[0_4px_18px_rgba(0,0,0,0.28)] ${
              isMarathi
                ? "text-[clamp(2.75rem,11vw,4.25rem)] leading-[1.22]"
                : "text-[clamp(3.35rem,13vw,5.25rem)] leading-[1.02]"
            }`}
          >
            {content.couple.first}
          </motion.h1>

          <motion.span
            {...item(0.74)}
            className={`font-couple my-0.5 text-gold-soft ${
              isMarathi ? "text-xl sm:text-2xl" : "text-3xl sm:text-4xl"
            }`}
          >
            {content.couple.amp}
          </motion.span>

          <motion.span
            {...item(0.9)}
            className={`font-couple text-cream drop-shadow-[0_4px_18px_rgba(0,0,0,0.28)] ${
              isMarathi
                ? "text-[clamp(2.75rem,11vw,4.25rem)] leading-[1.22]"
                : "text-[clamp(3.35rem,13vw,5.25rem)] leading-[1.02]"
            }`}
          >
            {content.couple.second}
          </motion.span>
        </div>

        {/* Date pill */}
        <motion.div
          {...item(1.1)}
          className="rounded-full border border-gold/65 bg-wine-deep/45 px-6 py-2 text-sm tracking-[0.16em] text-gold-soft uppercase backdrop-blur-sm sm:text-base"
        >
          {content.hero.dateDisplay}
        </motion.div>

        {/* Venue */}
        <motion.p
          {...item(1.25)}
          className="mt-3.5 text-sm tracking-wide text-cream/85 sm:text-base"
        >
          {content.hero.venueShort}
        </motion.p>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#countdown"
        {...item(1.45)}
        className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-20 flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.24em] text-cream/65 transition-colors hover:text-gold-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <span>{content.hero.scrollHint}</span>
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </motion.a>
    </header>
  );
}
