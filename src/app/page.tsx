import { Suspense } from "react";
import type { Metadata } from "next";
import { WEDDING } from "@/data/wedding";
import { WeddingInvite } from "@/components/WeddingInvite";

interface PageProps {
  searchParams: Promise<{ img?: string }>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const ogUrl = params.img === "v2" ? "/api/og?img=v2" : "/api/og";

  return {
    openGraph: {
      title: WEDDING.meta.title,
      description: WEDDING.meta.description,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: ogUrl,
          width: 1200,
          height: 630,
          alt: `${WEDDING.couple.first} & ${WEDDING.couple.second} — Wedding Invitation`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: WEDDING.meta.title,
      description: WEDDING.meta.description,
      images: [ogUrl],
    },
  };
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100svh] items-center justify-center bg-wine-deep text-cream">
          <span className="font-couple text-3xl text-gold-soft">
            Kshitij &amp; Janhavi
          </span>
        </div>
      }
    >
      <WeddingInvite />
    </Suspense>
  );
}
