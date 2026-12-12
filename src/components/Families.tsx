"use client";

import { WEDDING } from "@/data/wedding";
import { RevealSection } from "./RevealSection";
import { OrnamentDivider } from "./OrnamentDivider";

export function Families() {
  return (
    <RevealSection id="families" className="px-5 py-8 text-center sm:px-10">
      <p className="text-xs uppercase tracking-[0.24em] text-rose">
        {WEDDING.blessingSub}
      </p>
      <h2 className="font-heading mt-1.5 text-4xl text-wine sm:text-5xl">
        With Love From Our Families
      </h2>

      <div className="mx-auto mt-7 grid max-w-xl gap-4 sm:grid-cols-2">
        {WEDDING.families.map((fam) => (
          <div
            key={fam.side}
            className="rounded-2xl border border-line bg-card px-5 py-6 shadow-[0_4px_20px_rgba(92,26,51,0.05)]"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-rose">
              {fam.label}
            </p>
            <p className="mt-2.5 text-lg font-medium leading-snug text-ink sm:text-xl">
              {fam.parents}
            </p>
            <p className="mt-1 text-sm italic text-mute">{fam.hometown}</p>
          </div>
        ))}
      </div>

      <OrnamentDivider className="mt-10 mb-0" />
    </RevealSection>
  );
}
