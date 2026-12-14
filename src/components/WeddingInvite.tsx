"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { formatGuestName } from "@/lib/guest";
import { getInviteContent } from "@/data/locales";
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
  const showDressCode = searchParams.get("dc") !== "false";
  const imageVariant = searchParams.get("img") === "v2" ? "v2" : "default";
  const soundOff = searchParams.get("sound") === "off";
  const showCredits = searchParams.get("c") !== "false";
  const skipWelcome = searchParams.get("wlc") === "off";
  const lang = searchParams.get("lang") === "marathi" ? "mr" : "en";
  const content = getInviteContent(lang);

  const [isOpen, setIsOpen] = useState(skipWelcome);
  const [isPlaying, setIsPlaying] = useState(false);
  const { start, stop } = useAmbientAudio();

  const handleOpen = (withSound: boolean) => {
    setIsOpen(true);
    if (!soundOff && withSound) {
      start();
      setIsPlaying(true);
    }
  };

  const handleToggleAudio = () => {
    if (soundOff) return;
    if (isPlaying) {
      stop();
      setIsPlaying(false);
    } else {
      start();
      setIsPlaying(true);
    }
  };

  return (
    <div data-lang={lang} className="min-h-screen bg-wine-deep">
      <AnimatePresence>
        {!isOpen && (
          <EntryGate
            content={content}
            guestName={guestName}
            soundOff={soundOff}
            onOpen={handleOpen}
          />
        )}
      </AnimatePresence>

      {!soundOff && (
        <AudioToggle
          isPlaying={isPlaying}
          onToggle={handleToggleAudio}
          visible={isOpen}
          labels={content.audio}
        />
      )}

      {/* Centered editorial container: full width on mobile, framed ~720px on desktop */}
      <main className="mx-auto min-h-screen w-full max-w-[720px] bg-bg shadow-[0_0_80px_rgba(0,0,0,0.45)] md:border-x md:border-gold/25">
        <Hero content={content} guestName={guestName} revealed={isOpen} />
        <Countdown content={content} />
        <CoupleSpotlight content={content} imageVariant={imageVariant} />
        <Families content={content} />
        <Celebrations content={content} />
        {showDressCode && <DressCode content={content} />}
        <ClosingFooter content={content} showCredits={showCredits} />
      </main>
    </div>
  );
}
