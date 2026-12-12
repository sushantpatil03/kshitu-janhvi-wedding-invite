import { ImageResponse } from "next/og";
import { WEDDING } from "@/data/wedding";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 50% 35%, #7d2a49 0%, #5c1a33 55%, #3e0f22 100%)",
          color: "#fbe6d0",
          padding: "56px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Outer gold frame */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "2px solid rgba(232, 163, 61, 0.55)",
            borderRadius: "16px",
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 24,
            letterSpacing: "0.22em",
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
            fontSize: 88,
            fontStyle: "italic",
            color: "#fbe6d0",
            lineHeight: 1.05,
            marginBottom: 20,
          }}
        >
          {`${WEDDING.couple.first} & ${WEDDING.couple.second}`}
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#fbd27a",
            padding: "10px 28px",
            border: "1px solid rgba(232, 163, 61, 0.6)",
            borderRadius: "999px",
            marginBottom: 16,
          }}
        >
          {WEDDING.dateDisplay}
        </div>
        <div
          style={{
            fontSize: 24,
            color: "rgba(251, 230, 208, 0.85)",
          }}
        >
          {WEDDING.venueShort}
        </div>
      </div>
    ),
    { ...size }
  );
}
