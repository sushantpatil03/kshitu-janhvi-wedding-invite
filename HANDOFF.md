# Wedding Invitation Site: Handoff

Read this first. It gives an agent or developer everything needed to continue from the prototype.

## Goal
A very beautiful, non-generic wedding invitation website for a family wedding (Indian, Maharashtrian context). **Mobile phones are the primary target**: guests will open the link from WhatsApp on a mix of mid-range Android and iPhones. The reaction we want on first open is "wow". It should feel like a designed experience, not a template.

## Current state
- One self-contained file: `invitation.html` (about 10 KB). Plain HTML, CSS and a small inline script. No build step, no frameworks.
- It was built as a prototype in a chat session and **has not been tested on a real phone yet**. Treat the first job as verifying it on a real device.
- All content is **placeholder**: Aarav & Meera, Rose Garden Lawns Pune, 14 Feb 2027 at 6:00 PM, family names, event names. Real details go in later (see "Content to replace").

## Inspiration (reference only)
A Netlify-hosted Indian wedding invite site (blush and cream, script names, hanging lanterns, countdown, family section, two event cards with map links, closing gradient, illustrated invitation cards). We reproduced the **structure and mood**, not its text, names or artwork. Do not copy their copy or artwork.

## Design system (as built)
| Token | Value | Use |
|---|---|---|
| wine | `#5c1a33` (deep `#3e0f22`, mid `#7d2a49`) | hero and footer background, headings |
| rose | `#b4607a` | accents, buttons, names in family section |
| gold / marigold | `#e8a33d` (also `#f2b13d`, `#e8832d`, `#fbd27a`) | toran, lanterns, rules, pill border |
| cream | `#fbe6d0` | text on wine |
| bg / card | `#fbf3ea` / `#fffaf3` | page and card backgrounds (light) |
| ink / mute / line | `#3b2230` / `#7a5a68` / `#e9d3c4` | text, secondary text, borders |

Type:
- **Pinyon Script**: names, section titles, card titles (`.script`)
- **Cormorant Garamond** (400/500/600/italic): everything else
- Both load from Google Fonts with `Georgia` and `cursive` fallbacks.

Dark mode: CSS variables are overridden under `prefers-color-scheme: dark` (and `[data-theme]`). The hero and footer stay wine in both modes. Check it still looks intentional, and consider forcing light only if dark looks off.

## Page structure
1. **Hero** (`header.hero`, 100svh): toran garland (SVG generated in JS), 3 swaying lanterns, blessing line, invite line, names, date pill, venue, "scroll for details".
2. **Countdown** (`section` + `.count`): live timer to `2027-02-14T18:00:00+05:30` (IST). Edit the date in the inline script.
3. **Families** (`section.fam`): bride's and groom's parents.
4. **Celebrations** (`.card` x2): Haldi & Sangeet, Wedding Muhurat, each with date, time, venue and a Google Maps search link.
5. **Closing** (`footer.end`): "Two Hearts, One Journey".

Reusable SVG `<symbol>`s are defined at the top of `<body>`: `#ln` (lantern), `#orn` (divider ornament).

## Motion
The hero opening is the one big moment. Keep everything else quiet.
- Hero sequence is CSS only, staggered: blessing (0.3s), invite line (0.7s), first name (1.1s), "&" (1.6s), second name (1.9s), date pill (2.7s), venue (3s), scroll hint (3.4s).
- Lanterns sway forever (`sway`, 5s, offset delays).
- Rules: animate **only `transform` and `opacity`** where possible (the `ink` reveal also uses `filter: blur`, which is the first thing to cut if a mid-range Android stutters). Respect `prefers-reduced-motion` (see known gaps).

## Known gaps and risks (check these first)
1. **Not tested on a real phone.** Check hero fit at 360 x 640, 390 x 844 and 412 x 915. The name size is `4.6rem` and may need clamping on narrow screens.
2. **`prefers-reduced-motion` is not implemented yet.** Add a media query that disables the hero animations and the lantern sway. Elements already use `animation-fill-mode: both`, so with animations removed they must still end up visible. Verify.
3. **Toran is stretched** (`preserveAspectRatio="none"`), so the marigold circles can look oval on wide or narrow screens. Switch to a fixed-aspect approach.
4. **Page is capped at `max-width: 480px`** and centered on desktop, with wine on the sides. Decide on a proper desktop treatment.
5. **Fonts are loaded from Google Fonts.** If the page must work offline or load faster on poor networks, self-host and subset them.
6. **No images yet.** The photo gallery and the illustrated invitation cards are missing.
7. **No RSVP** and no backend.
8. Safe-area padding is applied on `:root` for notched phones. Test it on an iPhone.

## Roadmap, in order
1. Verify on a real phone and fix layout issues. Add reduced-motion support.
2. Replace placeholders with real content (below).
3. **Entry moment** (biggest "wow" upgrade): a first-open envelope or gate reveal before the hero, tap to open, optional soft music with a mute toggle. It must be skippable.
4. **Personalised guest links**: for example `?g=Sharma-Family` renders "Hi Sharma Family" in the hero. Keep it a plain query param, so the link stays shareable on WhatsApp.
5. Photo section (pre-wedding shoot) with lazy loading and compressed images (WebP, under about 200 KB each).
6. RSVP (a simple form posting to a Google Sheet or a small backend) and an "Add to calendar" button per event.
7. Per-event pages or sections for more functions (mehendi, reception, and so on), plus a dress code and travel/stay section.
8. WhatsApp-friendly share preview: Open Graph title, description and image (`og:image`), so the link looks good when pasted in a chat.
9. Optional migration to **Next.js + Tailwind + GSAP ScrollTrigger + Lenis + Framer Motion** if scroll-driven storytelling or pinned scenes are wanted. The prototype is deliberately framework-free, so only do this if the design needs it.

## Content to replace
- Names (hero, families, footer, `<title>`) and the `claude:search` meta tag, which can be deleted.
- Date, muhurat, event names, times, and the countdown target date.
- Venue name and address, plus the two Google Maps links.
- Both families' names and hometowns, and any lines about elders or "in loving memory" if wanted.
- Blessing line ("Shri Ganeshaya Namah") and invite wording, to match family tradition.
- Photos and any invitation card artwork.

## Constraints and principles
- **Mobile first.** Design at about 390 px wide, then scale up.
- Keep it light: target under 1 MB first load (excluding photos), smooth at 60 fps on a mid-range Android.
- Restraint: one big moment (the hero and entry), calm everywhere else. Avoid fade-and-slide-in on every section and avoid hover effects on every card.
- Accessible: sufficient contrast, visible keyboard focus, reduced-motion respected, real text (not text baked into images) for names, dates and venues.
- Typography: keep the script font to names and titles only, so body text stays readable.
- Do not use localStorage or any tracking. Guest names in links are the only personal data.

## How to run
Open `invitation.html` in a browser, or serve the folder (`npx serve .`). Test on a phone via the same Wi-Fi network or a Netlify/Vercel preview deploy.
