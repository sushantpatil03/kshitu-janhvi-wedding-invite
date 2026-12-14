"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Volume2 } from "lucide-react";
import type { InviteContent } from "@/data/locales";
import { OrnamentDivider } from "./OrnamentDivider";

interface EntryGateProps {
  content: InviteContent;
  guestName: string | null;
  soundOff?: boolean;
  onOpen: (withSound: boolean) => void;
}

function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`pointer-events-none absolute text-gold/55 ${className}`}
    >
      <path
        d="M2 22 V6 C2 3.8 3.8 2 6 2 H22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M6 15 V8 C6 6.9 6.9 6 8 6 H15"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.7"
      />
      <circle cx="6" cy="6" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function EntryGate({
  content,
  guestName,
  soundOff = false,
  onOpen,
}: EntryGateProps) {
  const prefersReduced = useReducedMotion();
  const [showToast, setShowToast] = useState(!soundOff);

  useEffect(() => {
    if (soundOff) return;
    const timer = window.setTimeout(() => setShowToast(false), 4200);
    return () => window.clearTimeout(timer);
  }, [soundOff]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope — tap anywhere to open"
      onClick={() => onOpen(!soundOff)}
      initial={{ opacity: 1 }}
      exit={
        prefersReduced
          ? { opacity: 0, transition: { duration: 0.25 } }
          : {
              opacity: 0,
              scale: 1.03,
              transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            }
      }
      className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#7d2a49_0%,#5c1a33_54%,#3e0f22_100%)] px-6 py-8 text-center text-cream select-none"
    >
      {/* Double-line gold border frame with corner flourishes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-2xl border border-gold/35 sm:inset-7"
      >
        <CornerFlourish className="left-2.5 top-2.5" />
        <CornerFlourish className="right-2.5 top-2.5 rotate-90" />
        <CornerFlourish className="bottom-2.5 right-2.5 rotate-180" />
        <CornerFlourish className="bottom-2.5 left-2.5 -rotate-90" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5.5 rounded-xl border border-gold/15 sm:inset-8.5"
      />

      {/* Skip button (opens silently) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpen(false);
        }}
        className="absolute right-6 top-[max(1.25rem,env(safe-area-inset-top))] z-10 rounded-full border border-cream/25 bg-wine-deep/40 px-3.5 py-1 text-xs uppercase tracking-[0.18em] text-cream/80 transition-colors hover:border-gold/60 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {content.entry.skip}
      </button>

      {/* Center invitation card */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-w-sm flex-col items-center"
      >
        <p className="font-marathi mb-5 text-sm tracking-[0.06em] text-gold-soft/95 sm:text-base">
          {content.blessing}
        </p>

        {/* Focal guest greeting — crisp, upright, regal */}
        {guestName ? (
          <div className="mb-3 flex flex-col items-center">
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold-soft/85">
              {content.entry.dearEyebrow}
            </span>
            <h1 className="font-serif-editorial mt-1.5 text-3xl font-semibold tracking-wide text-cream drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-4xl">
              {guestName},
            </h1>
          </div>
        ) : (
          <div className="mb-3 flex flex-col items-center">
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold-soft/85">
              {content.entry.cordiallyEyebrow}
            </span>
            <h1 className="font-serif-editorial mt-1.5 text-2xl font-semibold tracking-wide text-cream sm:text-3xl">
              {content.entry.youAreInvited}
            </h1>
          </div>
        )}

        <p className="max-w-[17rem] text-sm leading-relaxed tracking-wide text-pretty text-cream/80 sm:text-base">
          {content.entry.toCelebrate}
        </p>

        <OrnamentDivider className="my-5" />

        {/* Couple names — secondary to the guest greeting on this card */}
        <p className="font-heading mb-8 text-4xl leading-none text-gold-soft sm:text-5xl">
          {content.couple.first} {content.couple.amp} {content.couple.second}
        </p>

        {/* Refined matte wax-and-gold medallion seal */}
        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(!soundOff);
          }}
          whileHover={prefersReduced ? undefined : { scale: 1.05 }}
          whileTap={prefersReduced ? undefined : { scale: 0.95 }}
          aria-label="Open wedding invitation"
          className="group relative flex h-22 w-22 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <span
            aria-hidden="true"
            className="animate-soft-pulse absolute -inset-1.5 rounded-full border border-gold/30"
          />
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="h-full w-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
          >
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="#4a1228"
              stroke="#e8a33d"
              strokeWidth="1.5"
            />
            <circle
              cx="50"
              cy="50"
              r="39"
              fill="#5c1a33"
              stroke="#fbd27a"
              strokeWidth="0.9"
              strokeDasharray="2 2"
              opacity="0.85"
            />
            <circle
              cx="50"
              cy="50"
              r="34"
              fill="none"
              stroke="#e8a33d"
              strokeWidth="1"
              opacity="0.65"
            />
          </svg>
          <span
            className={`font-serif-editorial absolute font-semibold text-gold-soft ${
              content.lang === "mr"
                ? "text-sm tracking-normal"
                : "text-lg tracking-[0.14em]"
            }`}
          >
            {content.couple.monogram}
          </span>
        </motion.button>

        <p className="mt-4 text-[11px] uppercase tracking-[0.26em] text-cream/70">
          {content.entry.tapPrompt}
        </p>
      </motion.div>

      {/* Auto-fading volume toast on initial load */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 8, transition: { duration: 0.6 } }
            }
            transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute bottom-[max(2rem,env(safe-area-inset-bottom))] z-20 flex items-center gap-2 rounded-full border border-gold/40 bg-wine-deep/90 px-4 py-2 text-xs tracking-wide text-gold-soft shadow-lg backdrop-blur-md"
          >
            <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{content.entry.volumeToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
