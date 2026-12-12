"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { formatGuestName } from "@/lib/guest";
import { EntryGate } from "./EntryGate";
import { AudioToggle, useAmbientAudio } from "./AudioToggle";
import { Hero } from "./Hero";
import { Countdown } from "./Countdown";
import { CoupleSpotlight } from "./CoupleSpotlight";
import { Families } from "./Families";
import { Celebrations } from "./Celebrations";
import { DressCode } from "./DressCode";
import { ClosingFooter } from "./ClosingFooter";

export function WeddingInvite() {
  const searchParams = useSearchParams();
  const guestName = formatGuestName(searchParams.get("name"));

  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const { start, stop } = useAmbientAudio();

  const handleOpen = (withSound: boolean) => {
    setIsOpen(true);
    if (withSound) {
      start();
      setIsPlaying(true);
    }
  };

  const handleToggleAudio = () => {
    if (isPlaying) {
      stop();
      setIsPlaying(false);
    } else {
      start();
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-screen bg-wine-deep">
      <AnimatePresence>
        {!isOpen && <EntryGate guestName={guestName} onOpen={handleOpen} />}
      </AnimatePresence>

      <AudioToggle
        isPlaying={isPlaying}
        onToggle={handleToggleAudio}
        visible={isOpen}
      />

      {/* Centered editorial container: full width on mobile, framed ~720px on desktop */}
      <main className="mx-auto min-h-screen w-full max-w-[720px] bg-bg shadow-[0_0_80px_rgba(0,0,0,0.45)] md:border-x md:border-gold/25">
        <Hero guestName={guestName} revealed={isOpen} />
        <Countdown />
        <CoupleSpotlight />
        <Families />
        <Celebrations />
        <DressCode />
        <ClosingFooter />
      </main>
    </div>
  );
}
