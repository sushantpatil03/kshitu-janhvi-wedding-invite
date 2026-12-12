"use client";

import { useEffect, useState } from "react";
import { WEDDING } from "@/data/wedding";
import { RevealSection } from "./RevealSection";
import { OrnamentDivider } from "./OrnamentDivider";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: false,
  };
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft(WEDDING.targetIso));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: timeLeft ? String(timeLeft.days) : "--" },
    { label: "Hours", value: timeLeft ? pad(timeLeft.hours) : "--" },
    { label: "Minutes", value: timeLeft ? pad(timeLeft.minutes) : "--" },
    { label: "Seconds", value: timeLeft ? pad(timeLeft.seconds) : "--" },
  ];

  return (
    <RevealSection id="countdown" className="px-5 py-12 text-center sm:px-10">
      <p className="text-xs uppercase tracking-[0.24em] text-rose">
        Counting down to the Muhurat
      </p>
      <h2 className="font-heading mt-1.5 text-4xl text-wine sm:text-5xl">
        Until the Antarpat Drops
      </h2>

      {timeLeft?.passed ? (
        <p className="mt-6 text-lg italic text-mute">
          The celebrations have begun!
        </p>
      ) : (
        <div
          aria-label="Wedding countdown"
          className="mx-auto mt-7 grid max-w-md grid-cols-4 gap-2.5 sm:gap-4"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              className="rounded-xl border border-line bg-card px-2 py-4 shadow-[0_4px_18px_rgba(92,26,51,0.05)]"
            >
              <div className="font-serif-editorial text-3xl font-semibold tabular-nums text-wine sm:text-4xl">
                {unit.value}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-mute">
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <OrnamentDivider className="mt-10 mb-0" />
    </RevealSection>
  );
}
