"use client";

import { useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface AudioToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
  visible: boolean;
  labels?: {
    on: string;
    off: string;
  };
}

const AUDIO_SRC = "/audio/bg-music.mp3";
const TARGET_VOLUME = 0.68;

/**
 * Plays the trimmed background MP3 track (/audio/bg-music.mp3) at a gentle volume.
 * Automatically pauses when the page loses focus or goes to the background (e.g. switching apps)
 * and resumes when the user returns if sound is still enabled.
 */
export function useAmbientAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldPlayRef = useRef(false);

  const ensureAudio = () => {
    if (typeof window === "undefined") return null;
    if (!audioRef.current) {
      const audio = new Audio(AUDIO_SRC);
      audio.loop = true;
      audio.preload = "none";
      audio.volume = TARGET_VOLUME;
      audioRef.current = audio;
    }
    return audioRef.current;
  };

  const start = () => {
    shouldPlayRef.current = true;
    const audio = ensureAudio();
    if (!audio) return;
    audio.volume = TARGET_VOLUME;
    if (!document.hidden) {
      void audio.play().catch(() => {
        // Ignore autoplay rejections if browser blocks playback
      });
    }
  };

  const stop = () => {
    shouldPlayRef.current = false;
    if (!audioRef.current) return;
    audioRef.current.pause();
  };

  useEffect(() => {
    const pauseForBackground = () => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
    };

    const resumeIfActive = () => {
      if (
        shouldPlayRef.current &&
        !document.hidden &&
        document.hasFocus() &&
        audioRef.current &&
        audioRef.current.paused
      ) {
        void audioRef.current.play().catch(() => {});
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseForBackground();
      } else {
        resumeIfActive();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", pauseForBackground);
    window.addEventListener("blur", pauseForBackground);
    window.addEventListener("focus", resumeIfActive);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", pauseForBackground);
      window.removeEventListener("blur", pauseForBackground);
      window.removeEventListener("focus", resumeIfActive);

      shouldPlayRef.current = false;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  return { start, stop };
}

export function AudioToggle({
  isPlaying,
  onToggle,
  visible,
  labels = { on: "Sound On", off: "Muted" },
}: AudioToggleProps) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Mute ambient music" : "Play ambient music"}
      className="fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-40 flex items-center gap-1.5 rounded-full border border-gold/45 bg-wine-deep/85 px-3 py-1.5 text-xs tracking-wide text-cream shadow-lg backdrop-blur-md transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-gold-soft" aria-hidden="true" />
          <span>{labels.on}</span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-cream/70" aria-hidden="true" />
          <span className="text-cream/80">{labels.off}</span>
        </>
      )}
    </button>
  );
}
