"use client";

import type { InviteContent } from "@/data/locales";
import { RevealSection } from "./RevealSection";

export function DressCode({ content }: { content: InviteContent }) {
  return (
    <RevealSection id="dress-code" className="px-5 pb-14 pt-6 text-center sm:px-10">
      <p className="text-xs uppercase tracking-[0.24em] text-rose">
        {content.dressCode.eyebrow}
      </p>
      <h2 className="font-heading mt-1.5 text-4xl text-wine sm:text-5xl">
        {content.dressCode.heading}
      </h2>
      <p className="mt-2 text-sm italic text-mute">
        {content.dressCode.summary}
      </p>

      <div className="mx-auto mt-6 grid max-w-2xl gap-3.5 sm:grid-cols-3">
        {content.dressCode.items.map((item) => (
          <div
            key={item.occasion}
            className="flex flex-col items-center rounded-2xl border border-line bg-card px-5 py-4 shadow-[0_4px_16px_rgba(92,26,51,0.04)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-wine">
              {item.occasion}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink">
              {item.attire}
            </p>
            <div className="mt-3 flex items-center gap-2" aria-hidden="true">
              {item.palette.map((hex) => (
                <span
                  key={hex}
                  className="h-3.5 w-3.5 rounded-full border border-line shadow-xs"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </RevealSection>
  );
}
