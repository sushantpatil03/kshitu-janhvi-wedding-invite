"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { WEDDING } from "@/data/wedding";
import sparklersImg from "@/data/img/IMG-20261212-WA0037.jpg";
import archImg from "@/data/img/IMG-20261212-WA0045.jpg";
import beachImg from "@/data/img/IMG-20261212-WA0041.jpg";
import { RevealSection } from "./RevealSection";
import { OrnamentDivider } from "./OrnamentDivider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CoupleSpotlight() {
  const prefersReduced = useReducedMotion();

  return (
    <RevealSection id="moments" className="px-5 py-6 text-center sm:px-10">
      {/* Cinematic Sparklers Night-Sky Feature (WA0037) */}
      <div className="relative mx-auto max-w-xl overflow-hidden rounded-2xl border border-gold/45 shadow-[0_14px_40px_rgba(62,15,34,0.18)]">
        <div className="relative aspect-[3/4] w-full sm:aspect-[4/5]">
          <Image
            src={sparklersImg}
            alt="Kshitu and Janhvi celebrating with sparklers under the night sky"
            fill
            placeholder="blur"
            sizes="(max-width: 720px) 100vw, 600px"
            className="object-cover object-bottom"
          />

          {/* Subtle dark scrim only in the upper sky for crisp text readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-black/55 via-black/20 to-transparent"
          />

          {/* Text positioned in the starry night sky */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="absolute inset-x-0 top-0 flex flex-col items-center px-6 pt-9 text-center text-cream sm:pt-12"
          >
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-soft/90">
              Together in Every Light
            </p>
            <h2 className="font-couple mt-2 text-4xl leading-none text-cream drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-5xl">
              {WEDDING.couple.first} {WEDDING.couple.amp} {WEDDING.couple.second}
            </h2>
            <p className="mt-2.5 max-w-xs text-sm italic leading-relaxed text-cream/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] sm:text-base">
              Two hearts, one promise — counting the moments until we celebrate with you.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Two-photo Moments Together pair (WA0045 & WA0041) */}
      <div className="mx-auto mt-5 grid max-w-xl grid-cols-2 gap-3.5 sm:gap-5">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
          className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-card shadow-[0_6px_22px_rgba(92,26,51,0.08)]"
        >
          <Image
            src={archImg}
            alt="Kshitu and Janhvi beneath a warm stone archway"
            fill
            placeholder="blur"
            sizes="(max-width: 720px) 46vw, 290px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
          className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-card shadow-[0_6px_22px_rgba(92,26,51,0.08)]"
        >
          <Image
            src={beachImg}
            alt="Kshitu and Janhvi smiling together on the beach"
            fill
            placeholder="blur"
            sizes="(max-width: 720px) 46vw, 290px"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </motion.div>
      </div>

      <OrnamentDivider className="mt-10 mb-0" />
    </RevealSection>
  );
}
