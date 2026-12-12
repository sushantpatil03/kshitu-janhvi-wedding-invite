"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { WEDDING } from "@/data/wedding";

interface EntryGateProps {
  guestName: string | null;
  onOpen: (withSound: boolean) => void;
}

export function EntryGate({ guestName, onOpen }: EntryGateProps) {
  const prefersReduced = useReducedMotion();
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowToast(false), 4200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
      initial={{ opacity: 1 }}
      exit={
        prefersReduced
          ? { opacity: 0, transition: { duration: 0.25 } }
          : {
              opacity: 0,
              scale: 1.04,
              transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            }
      }
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#7d2a49_0%,#5c1a33_52%,#3e0f22_100%)] px-6 py-8 text-center text-cream"
    >
      {/* Subtle double-line gold border frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-2xl border border-gold/30 sm:inset-7"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5.5 rounded-xl border border-gold/15 sm:inset-8.5"
      />

      {/* Skip button */}
      <button
        type="button"
        onClick={() => onOpen(false)}
        className="absolute right-6 top-[max(1.25rem,env(safe-area-inset-top))] z-10 rounded-full border border-cream/20 px-3.5 py-1 text-xs uppercase tracking-[0.18em] text-cream/75 transition-colors hover:border-gold/50 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        Skip
      </button>

      {/* Center invitation card */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-w-sm flex-col items-center"
      >
        <p className="font-marathi mb-3 text-sm tracking-[0.06em] text-gold-soft/95 sm:text-base">
          {WEDDING.blessing}
        </p>

        {guestName ? (
          <div className="mb-6 space-y-1">
            <p className="font-couple text-4xl text-cream sm:text-5xl">
              Dear {guestName},
            </p>
            <p className="text-base italic tracking-wide text-cream/85 sm:text-lg">
              you are warmly invited to the wedding of
            </p>
          </div>
        ) : (
          <p className="mb-6 text-base italic tracking-wide text-cream/85 sm:text-lg">
            You are warmly invited to the wedding of
          </p>
        )}

        <h1 className="font-couple mb-8 text-5xl leading-none text-gold-soft sm:text-6xl">
          {WEDDING.couple.first} {WEDDING.couple.amp} {WEDDING.couple.second}
        </h1>

        {/* Wax seal button */}
        <motion.button
          type="button"
          onClick={() => onOpen(true)}
          whileHover={prefersReduced ? undefined : { scale: 1.05 }}
          whileTap={prefersReduced ? undefined : { scale: 0.95 }}
          aria-label="Tap to open wedding invitation"
          className="group relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold/75 bg-[radial-gradient(circle_at_35%_30%,#b4607a_0%,#7d2a49_45%,#3e0f22_100%)] shadow-[0_12px_36px_rgba(0,0,0,0.45),inset_0_2px_6px_rgba(251,210,122,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <span
            aria-hidden="true"
            className="animate-soft-pulse absolute -inset-2.5 rounded-full border border-gold/35"
          />
          <span className="font-couple text-2xl tracking-wider text-gold-soft">
            {WEDDING.couple.first[0]} &amp; {WEDDING.couple.second[0]}
          </span>
        </motion.button>

        <p className="mt-5 text-xs uppercase tracking-[0.24em] text-cream/75">
          Tap seal to open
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
            <span>Turn up your volume for the full vibe</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
