"use client";

import type { CSSProperties } from "react";

interface PetalConfig {
  left: string;
  delay: string;
  duration: string;
  drift: string;
  rotate: string;
  opacity: number;
  scale: number;
  variant: "marigold" | "rose" | "cream";
}

const PETALS: PetalConfig[] = [
  { left: "8%", delay: "0s", duration: "13s", drift: "22px", rotate: "160deg", opacity: 0.28, scale: 0.85, variant: "marigold" },
  { left: "19%", delay: "3.2s", duration: "16s", drift: "-18px", rotate: "-140deg", opacity: 0.24, scale: 0.72, variant: "rose" },
  { left: "31%", delay: "1.4s", duration: "14.5s", drift: "26px", rotate: "200deg", opacity: 0.3, scale: 0.9, variant: "cream" },
  { left: "44%", delay: "5.8s", duration: "15s", drift: "-24px", rotate: "130deg", opacity: 0.24, scale: 0.78, variant: "marigold" },
  { left: "57%", delay: "2.1s", duration: "13.5s", drift: "16px", rotate: "-170deg", opacity: 0.26, scale: 0.82, variant: "rose" },
  { left: "69%", delay: "6.5s", duration: "17s", drift: "-20px", rotate: "190deg", opacity: 0.22, scale: 0.7, variant: "marigold" },
  { left: "81%", delay: "0.9s", duration: "14s", drift: "20px", rotate: "-150deg", opacity: 0.28, scale: 0.88, variant: "cream" },
  { left: "91%", delay: "4.4s", duration: "15.5s", drift: "-22px", rotate: "165deg", opacity: 0.25, scale: 0.76, variant: "rose" },
  { left: "14%", delay: "8.2s", duration: "16.5s", drift: "18px", rotate: "145deg", opacity: 0.22, scale: 0.75, variant: "cream" },
  { left: "63%", delay: "9.5s", duration: "14.5s", drift: "-16px", rotate: "-185deg", opacity: 0.26, scale: 0.84, variant: "marigold" },
];

const COLORS: Record<PetalConfig["variant"], { fill: string; shade: string }> = {
  marigold: { fill: "#f2b13d", shade: "#e8832d" },
  rose: { fill: "#d47a94", shade: "#b4607a" },
  cream: { fill: "#fbe6d0", shade: "#e9d3c4" },
};

export function FallingPetals({ count = 10 }: { count?: number }) {
  const items = PETALS.slice(0, Math.min(count, PETALS.length));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {items.map((p, idx) => {
        const color = COLORS[p.variant];
        const style = {
          left: p.left,
          top: "-6%",
          "--petal-delay": p.delay,
          "--petal-dur": p.duration,
          "--petal-drift": p.drift,
          "--petal-rot": p.rotate,
          "--petal-opacity": p.opacity,
          animationDelay: p.delay,
        } as CSSProperties;

        return (
          <div key={idx} style={style} className="animate-petal-fall absolute">
            <svg
              width={Math.round(18 * p.scale)}
              height={Math.round(22 * p.scale)}
              viewBox="0 0 18 22"
            >
              <path
                d="M9 1 C14 4 17 10 14 16 C12 20 6 21 4 16 C1 10 4 4 9 1 Z"
                fill={color.fill}
              />
              <path
                d="M9 3 C11 8 11 14 9 19"
                stroke={color.shade}
                strokeWidth="0.9"
                fill="none"
                opacity="0.55"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
