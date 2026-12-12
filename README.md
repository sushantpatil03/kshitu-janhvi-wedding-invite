# Indian Wedding Invitation Template

A mobile-first, animated Indian wedding invitation built with **Next.js (App Router)**, **Tailwind CSS**, and **Framer Motion** — designed to feel like a bespoke card when opened from WhatsApp on iPhone and Android.

---

## Features

- **Personalized Guest Links (`?name=`):** Share `https://your-site.com/?name=Sharma-Family` to greet each guest or family by name on both the entry gate and hero (*"Dear Sharma Family"*).
- **Interactive Entry Gate:** Tap-anywhere matte gold & wine medallion reveal (with a silent **Skip** option) and an auto-fading volume prompt.
- **Smart Background Music:** Plays on tap at a gentle level and automatically pauses when the guest switches apps, locks their phone, or leaves the tab.
- **Festive Hero & Subtle Motion:** Fixed-aspect marigold & mango-leaf SVG toran, swaying brass lanterns, Ganpati Bappa centerpiece, Marathi Devanagari blessing (`Tiro Devanagari Marathi`), and sparse falling SVG petals (`prefers-reduced-motion` respected).
- **Switchable Typography:** Swap between `pinyon`, `great-vibes`, `alex-brush`, and `cormorant-italic` directly from `src/data/wedding.ts`.
- **Live IST Countdown & Details:** Countdown timer, couple photo spotlight, families, event cards with Google Maps links, and a compact dress code section.
- **WhatsApp Share Preview:** Dynamic `1200×630` Open Graph card generated via `src/app/opengraph-image.tsx` with your couple photo and wedding details.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000/?name=Sushant](http://localhost:3000/?name=Sushant) in your browser (or test on your phone over local Wi-Fi).

---

## Customize for Your Wedding

1. **Edit Wedding Content & Fonts:**
   Update `src/data/wedding.ts` with your names, parents, `targetIso` (IST timestamp), venue, events, dress code, and font choices (`fonts.coupleNames` & `fonts.sectionHeadings`).
2. **Swap Photos:**
   Replace the images in `src/data/img/` (keep transparent PNG for Ganpati Bappa and portrait/vertical photos for the couple spotlight).
   - If you rename `IMG-20261212-WA0045.jpg`, update the filename in `src/components/CoupleSpotlight.tsx` and `src/app/opengraph-image.tsx`.
3. **Swap Background Music:**
   Replace `public/audio/bg-music.mp3` with your own MP3 track.
4. **Share Personalized Links on WhatsApp:**
   Append `?name=Guest-Name` (hyphens or `+` become spaces automatically):
   - `https://your-domain.com/?name=Aarav` → *"Dear Aarav,"*
   - `https://your-domain.com/?name=Patil-Family` → *"Dear Patil Family,"*

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Theme tokens (wine, gold, rose, cream) & animations
│   ├── layout.tsx           # Google Fonts & Open Graph metadata
│   ├── opengraph-image.tsx  # WhatsApp share preview card generator
│   └── page.tsx             # Entry route with Suspense boundary
├── components/
│   ├── AudioToggle.tsx      # Background MP3 player + focus/visibility pause
│   ├── Celebrations.tsx     # Event cards with Google Maps links
│   ├── ClosingFooter.tsx    # Closing wine footer + subtle petals
│   ├── Countdown.tsx        # Live IST countdown timer
│   ├── CoupleSpotlight.tsx  # Heroic couple photo + 2-up moments grid
│   ├── DressCode.tsx        # Occasion attire & color swatches
│   ├── EntryGate.tsx        # Tap-anywhere invite gate + volume toast
│   ├── Families.tsx         # Bride & groom family cards
│   ├── FallingPetals.tsx    # Sparse SVG marigold & rose petals
│   ├── Hero.tsx             # Ganpati Bappa, toran, lanterns & couple names
│   ├── SwayingLanterns.tsx  # Animated SVG brass lanterns
│   ├── ToranGarland.tsx     # Fixed-aspect marigold & mango-leaf toran
│   └── WeddingInvite.tsx    # Main client orchestrator
├── data/
│   ├── img/                 # Ganpati Bappa PNG & couple photos
│   └── wedding.ts           # Single source of truth for all content & fonts
└── lib/
    └── guest.ts             # Sanitizes & formats `?name=` query params
public/
└── audio/
    └── bg-music.mp3         # Background audio track
```

---

## Deploy on Vercel

1. Push your fork to GitHub and import the repo into [Vercel](https://vercel.com/new).
2. *(Optional)* Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-invite.vercel.app`) in Vercel Environment Variables if using a custom domain so WhatsApp resolves `og:image` to your exact domain.
3. Deploy — `npm run build` statically prerenders the page and Open Graph image automatically.

---

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, TypeScript, `next/font`, `next/image`, `next/og`)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)
