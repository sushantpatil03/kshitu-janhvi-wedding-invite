import { WEDDING } from "@/data/wedding";
import { FallingPetals } from "./FallingPetals";

export function ClosingFooter({ showCredits = true }: { showCredits?: boolean }) {
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#5c1a33_0%,#3e0f22_100%)] px-6 pb-[max(3rem,env(safe-area-inset-bottom))] pt-14 text-center text-cream">
      <FallingPetals count={7} />

      <div className="relative z-20">
        <p className="font-heading text-4xl text-gold-soft sm:text-5xl">
          {WEDDING.closing.title}
        </p>
        <p className="mx-auto mt-3 max-w-sm text-sm italic leading-relaxed text-cream/80 sm:text-base">
          {WEDDING.closing.note}
        </p>

        <div className="mt-8 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.24em] text-gold-soft/80">
          <span className="h-px w-8 bg-gold/40" />
          <span>
            {WEDDING.couple.first} &amp; {WEDDING.couple.second}
          </span>
          <span className="h-px w-8 bg-gold/40" />
        </div>

        {showCredits && (
          <p className="mt-8 text-[10px] tracking-[0.14em] text-cream/35">
            Crafted with 🤍 by Sushant, Kshitij&apos;s brother
          </p>
        )}
      </div>
    </footer>
  );
}
