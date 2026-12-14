import { Suspense } from "react";
import type { Metadata } from "next";
import { WEDDING } from "@/data/wedding";
import { WeddingInvite } from "@/components/WeddingInvite";

interface PageProps {
  searchParams: Promise<{ img?: string; lang?: string }>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const isMarathi = params.lang === "marathi";

  const ogSearch = new URLSearchParams();
  if (params.img === "v2") ogSearch.set("img", "v2");
  if (isMarathi) ogSearch.set("lang", "marathi");
  const ogQuery = ogSearch.toString();
  const ogUrl = ogQuery ? `/api/og?${ogQuery}` : "/api/og";

  const title = isMarathi
    ? "क्षितिज आणि जान्हवी — लग्न निमंत्रण"
    : WEDDING.meta.title;
  const description = isMarathi
    ? "आमच्या कुटुंबियांच्या आशीर्वादाने, सोमवार ४ जानेवारी २०२७ रोजी आदित्य लॉन्स, भडगाव येथे क्षितिज आणि जान्हवी यांच्या शुभविवाह सोहळ्यास सस्नेह निमंत्रण."
    : WEDDING.meta.description;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: isMarathi ? "mr_IN" : "en_IN",
      images: [
        {
          url: ogUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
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
