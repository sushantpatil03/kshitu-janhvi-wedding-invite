"use client";

import { useEffect, useState } from "react";
import type { InviteContent } from "@/data/locales";
import { RevealSection } from "./RevealSection";
import { OrnamentDivider } from "./OrnamentDivider";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

const DEVANAGARI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function toMarathiDigits(value: string): string {
  return value.replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)] ?? d);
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

export function Countdown({ content }: { content: InviteContent }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft(content.targetIso));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [content.targetIso]);

  const fmt = (val: string) =>
    content.lang === "mr" ? toMarathiDigits(val) : val;

  const units = [
    {
      label: content.countdown.labels.days,
      value: timeLeft ? fmt(String(timeLeft.days)) : "--",
    },
    {
      label: content.countdown.labels.hours,
      value: timeLeft ? fmt(pad(timeLeft.hours)) : "--",
    },
    {
      label: content.countdown.labels.minutes,
      value: timeLeft ? fmt(pad(timeLeft.minutes)) : "--",
    },
    {
      label: content.countdown.labels.seconds,
      value: timeLeft ? fmt(pad(timeLeft.seconds)) : "--",
    },
  ];

  return (
    <RevealSection id="countdown" className="px-5 py-12 text-center sm:px-10">
      <p className="text-xs uppercase tracking-[0.24em] text-rose">
        {content.countdown.eyebrow}
      </p>
      <h2 className="font-heading mt-1.5 text-4xl text-wine sm:text-5xl">
        {content.countdown.heading}
      </h2>

      {timeLeft?.passed ? (
        <p className="mt-6 text-lg italic text-mute">
          {content.countdown.started}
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
