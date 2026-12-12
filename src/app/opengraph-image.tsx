import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { WEDDING } from "@/data/wedding";

export const alt = `${WEDDING.couple.first} & ${WEDDING.couple.second} — Wedding Invitation`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  const photoBuffer = readFileSync(
    join(process.cwd(), "src/data/img/IMG-20261212-WA0045.jpg")
  );
  const photoDataUrl = `data:image/jpeg;base64,${photoBuffer.toString("base64")}`;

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
          fontFamily: "Georgia, serif",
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
          <img
            src={photoDataUrl}
            alt="Kshitij and Janhvi"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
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
              fontSize: 20,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#fbd27a",
              marginBottom: 18,
            }}
          >
            Wedding Invitation
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 74,
              fontStyle: "italic",
              color: "#fbe6d0",
              lineHeight: 1.05,
              marginBottom: 24,
            }}
          >
            {`${WEDDING.couple.first} & ${WEDDING.couple.second}`}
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
            {WEDDING.dateDisplay}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: "rgba(251, 230, 208, 0.88)",
            }}
          >
            {WEDDING.venueShort}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
