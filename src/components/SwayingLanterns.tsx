"use client";

interface LanternProps {
  cordHeight: number;
  delaySeconds: number;
  scale?: number;
}

function Lantern({ cordHeight, delaySeconds, scale = 1 }: LanternProps) {
  return (
    <div
      className="animate-lantern-sway flex flex-col items-center"
      style={{
        animationDelay: `${delaySeconds}s`,
        transformOrigin: "top center",
      }}
    >
      <div
        className="w-px bg-gradient-to-b from-gold/80 to-gold/40"
        style={{ height: `${cordHeight}px` }}
      />
      <svg
        width={Math.round(36 * scale)}
        height={Math.round(56 * scale)}
        viewBox="0 0 36 56"
        aria-hidden="true"
        className="-mt-0.5 drop-shadow-[0_6px_14px_rgba(242,177,61,0.35)]"
      >
        {/* Top ring & cap */}
        <circle cx="18" cy="4" r="2.5" fill="none" stroke="#fbd27a" strokeWidth="1.4" />
        <path d="M11 11 L18 6 L25 11 Z" fill="#e8a33d" />
        {/* Lantern body */}
        <path
          d="M10 11 L26 11 L29 22 L25 39 L11 39 L7 22 Z"
          fill="#5c1a33"
          stroke="#e8a33d"
          strokeWidth="1.5"
        />
        {/* Warm inner glow */}
        <ellipse cx="18" cy="24" rx="5.5" ry="9" fill="#fbd27a" opacity="0.88" />
        <ellipse cx="18" cy="24" rx="3" ry="5.5" fill="#fffaf3" opacity="0.9" />
        {/* Bottom finial & tassel */}
        <path d="M12 39 L24 39 L18 45 Z" fill="#e8a33d" />
        <line x1="18" y1="45" x2="18" y2="54" stroke="#fbd27a" strokeWidth="1.3" />
      </svg>
    </div>
  );
}

export function SwayingLanterns() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-8 z-10 flex justify-between px-6 sm:px-14"
    >
      <Lantern cordHeight={52} delaySeconds={0} scale={0.9} />
      <Lantern cordHeight={28} delaySeconds={1.4} scale={0.78} />
      <Lantern cordHeight={58} delaySeconds={0.7} scale={0.92} />
    </div>
  );
}
