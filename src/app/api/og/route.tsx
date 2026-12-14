import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { WEDDING } from "@/data/wedding";

export function GET(request: NextRequest) {
  const variant = request.nextUrl.searchParams.get("img");
  const isMarathi = request.nextUrl.searchParams.get("lang") === "marathi";

  const photoBuffer =
    variant === "v2"
      ? readFileSync(
          join(
            process.cwd(),
            "src/data/img/v2",
            "WhatsApp Image 2026-12-14 at 11.54.50.jpeg"
          )
        )
      : readFileSync(
          join(process.cwd(), "src/data/img", "IMG-20261212-WA0045.jpg")
        );
  const photoDataUrl = `data:image/jpeg;base64,${photoBuffer.toString("base64")}`;

  const marathiFont = isMarathi
    ? readFileSync(
        join(
          process.cwd(),
          "src/data/fonts",
          "TiroDevanagariMarathi-Regular.ttf"
        )
      )
    : null;

  const copy = isMarathi
    ? {
        eyebrow: "शुभमंगल निमंत्रण",
        couple: "क्षितिज आणि जान्हवी",
        date: "सोमवार, ४ जानेवारी २०२७",
        venue: "आदित्य लॉन्स, भडगाव",
      }
    : {
        eyebrow: "Wedding Invitation",
        couple: `${WEDDING.couple.first} & ${WEDDING.couple.second}`,
        date: WEDDING.dateDisplay,
        venue: WEDDING.venueShort,
      };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "stretch",
          background:
            "radial-gradient(circle at 65% 40%, #7d2a49 0%, #5c1a33 55%, #3e0f22 100%)",
          color: "#fbe6d0",
          padding: "36px",
          fontFamily: isMarathi ? "TiroDevanagariMarathi" : "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Outer gold frame */}
        <div
          style={{
            position: "absolute",
            inset: "18px",
            border: "2px solid rgba(232, 163, 61, 0.55)",
            borderRadius: "16px",
            display: "flex",
          }}
        />

        {/* Left: Couple photo */}
        <div
          style={{
            width: "390px",
            height: "100%",
            display: "flex",
            borderRadius: "12px",
            overflow: "hidden",
            border: "2px solid rgba(232, 163, 61, 0.5)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoDataUrl}
            alt="Kshitij and Janhavi"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top",
            }}
          />
        </div>

        {/* Right: Invitation details */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingLeft: "36px",
            paddingRight: "20px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: isMarathi ? 24 : 20,
              letterSpacing: isMarathi ? "0.02em" : "0.24em",
              textTransform: isMarathi ? "none" : "uppercase",
              color: "#fbd27a",
              marginBottom: 18,
            }}
          >
            {copy.eyebrow}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: isMarathi ? 60 : 74,
              fontStyle: isMarathi ? "normal" : "italic",
              color: "#fbe6d0",
              lineHeight: isMarathi ? 1.2 : 1.05,
              marginBottom: 24,
            }}
          >
            {copy.couple}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#fbd27a",
              padding: "10px 28px",
              border: "1.5px solid rgba(232, 163, 61, 0.65)",
              borderRadius: "999px",
              marginBottom: 18,
            }}
          >
            {copy.date}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: "rgba(251, 230, 208, 0.88)",
            }}
          >
            {copy.venue}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      ...(marathiFont
        ? {
            fonts: [
              {
                name: "TiroDevanagariMarathi",
                data: marathiFont,
                style: "normal",
                weight: 400,
              },
            ],
          }
        : {}),
    }
  );
}
