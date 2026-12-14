"use client";

import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react";
import type { InviteContent } from "@/data/locales";
import { RevealSection } from "./RevealSection";
import { OrnamentDivider } from "./OrnamentDivider";

export function Celebrations({ content }: { content: InviteContent }) {
  return (
    <RevealSection id="celebrations" className="px-5 py-8 text-center sm:px-10">
      <p className="text-xs uppercase tracking-[0.24em] text-rose">
        {content.celebrations.eyebrow}
      </p>
      <h2 className="font-heading mt-1.5 text-4xl text-wine sm:text-5xl">
        {content.celebrations.heading}
      </h2>

      <div className="mx-auto mt-7 grid max-w-2xl gap-4 sm:grid-cols-3">
        {content.celebrations.items.map((ev) => (
          <article
            key={ev.id}
            className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 text-left shadow-[0_6px_24px_rgba(92,26,51,0.06)]"
          >
            <div>
              <h3 className="font-heading text-3xl text-wine">{ev.title}</h3>
              <p className="mt-1 text-sm italic text-mute">{ev.subtitle}</p>

              <div className="mt-5 space-y-2.5 text-sm text-ink">
                <div className="flex items-start gap-2.5">
                  <Calendar
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose"
                    aria-hidden="true"
                  />
                  <span>{ev.date}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose"
                    aria-hidden="true"
                  />
                  <span>{ev.time}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium">{ev.venue}</p>
                    {ev.address && (
                      <p className="text-xs text-mute">{ev.address}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <a
              href={ev.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-rose/40 bg-bg px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-wine transition-colors hover:border-wine hover:bg-wine hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine"
            >
              <span>{content.celebrations.mapButton}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>

      <OrnamentDivider className="mt-10 mb-0" />
    </RevealSection>
  );
}
