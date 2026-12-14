"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { InviteContent } from "@/data/locales";
import sparklersImg from "@/data/img/IMG-20261212-WA0037.jpg";
import archImg from "@/data/img/IMG-20261212-WA0045.jpg";
import beachImg from "@/data/img/IMG-20261212-WA0041.jpg";
import formalFullImg from "@/data/img/v2/WhatsApp Image 2026-12-14 at 11.54.50.jpeg";
import formalCloseImg from "@/data/img/v2/WhatsApp Image 2026-12-14 at 11.54.51.jpeg";
import { RevealSection } from "./RevealSection";
import { OrnamentDivider } from "./OrnamentDivider";

const EASE = [0.22, 1, 0.36, 1] as const;

interface CoupleSpotlightProps {
  content: InviteContent;
  imageVariant?: "default" | "v2";
}

export function CoupleSpotlight({
  content,
  imageVariant = "default",
}: CoupleSpotlightProps) {
  const prefersReduced = useReducedMotion();

  const leftPhoto = imageVariant === "v2" ? formalFullImg : archImg;
  const rightPhoto = imageVariant === "v2" ? formalCloseImg : beachImg;
  const leftAlt =
    imageVariant === "v2"
      ? "Kshitij and Janhavi in traditional formal attire"
      : "Kshitij and Janhavi beneath a warm stone archway";
  const rightAlt =
    imageVariant === "v2"
      ? "Kshitij and Janhvi smiling together in traditional attire"
      : "Kshitij and Janhvi smiling together on the beach";

  return (
    <RevealSection id="moments" className="px-5 py-6 text-center sm:px-10">
      {/* Cinematic Sparklers Night-Sky Feature (WA0037) */}
      <div className="relative mx-auto max-w-xl overflow-hidden rounded-2xl border border-gold/45 shadow-[0_14px_40px_rgba(62,15,34,0.18)]">
        <div className="relative aspect-[3/4] w-full sm:aspect-[4/5]">
          <Image
            src={sparklersImg}
            alt="Kshitij and Janhvi celebrating with sparklers under the night sky"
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
              {content.spotlight.eyebrow}
            </p>
            <h2 className="font-couple mt-2 text-4xl leading-none text-cream drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-5xl">
              {content.couple.first} {content.couple.amp} {content.couple.second}
            </h2>
            <p className="mt-2.5 max-w-xs text-sm italic leading-relaxed text-cream/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] sm:text-base">
              {content.spotlight.caption}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Two-photo Moments Together pair */}
      <div className="mx-auto mt-5 grid max-w-xl grid-cols-2 gap-3.5 sm:gap-5">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
          className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-card shadow-[0_6px_22px_rgba(92,26,51,0.08)]"
        >
          <Image
            src={leftPhoto}
            alt={leftAlt}
            fill
            placeholder="blur"
            sizes="(max-width: 720px) 46vw, 290px"
            className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
              imageVariant === "v2" ? "object-top" : ""
            }`}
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
            src={rightPhoto}
            alt={rightAlt}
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
