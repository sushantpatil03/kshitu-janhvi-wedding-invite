"use client";

import { useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface AudioToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
  visible: boolean;
}

/**
 * Generates a gentle, warm ambient tanpura-inspired harmonic drone using Web Audio API.
 * Zero external audio files required, works offline, and respects user gesture rules.
 */
export function useAmbientAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const startedRef = useRef(false);

  const start = () => {
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(520, ctx.currentTime);
      filter.Q.setValueAtTime(0.7, ctx.currentTime);

      // Soft Sa - Pa - Sa (C#3, G#3, C#4) warm sine/triangle blend
      const freqs = [138.59, 207.65, 277.18];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx === 1 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.35 : 0.18, ctx.currentTime);

        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
      });

      filter.connect(master);
      master.connect(ctx.destination);

      ctxRef.current = ctx;
      masterGainRef.current = master;
      startedRef.current = true;
    }

    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume();
    }

    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.cancelScheduledValues(ctxRef.current.currentTime);
      masterGainRef.current.gain.exponentialRampToValueAtTime(
        0.045,
        ctxRef.current.currentTime + 1.2
      );
    }
  };

  const stop = () => {
    if (!ctxRef.current || !masterGainRef.current) return;
    masterGainRef.current.gain.cancelScheduledValues(ctxRef.current.currentTime);
    masterGainRef.current.gain.exponentialRampToValueAtTime(
      0.0001,
      ctxRef.current.currentTime + 0.5
    );
  };

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  return { start, stop };
}

export function AudioToggle({ isPlaying, onToggle, visible }: AudioToggleProps) {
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
          <span>Sound On</span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-cream/70" aria-hidden="true" />
          <span className="text-cream/80">Muted</span>
        </>
      )}
    </button>
  );
}
