import { Suspense } from "react";
import { WeddingInvite } from "@/components/WeddingInvite";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100svh] items-center justify-center bg-wine-deep text-cream">
          <span className="font-script text-3xl text-gold-soft">
            Kshitu &amp; Janhvi
          </span>
        </div>
      }
    >
      <WeddingInvite />
    </Suspense>
  );
}
