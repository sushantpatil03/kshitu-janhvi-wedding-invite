"use client";

/**
 * Fixed-aspect scalloped marigold & mango-leaf toran garland.
 * Uses preserveAspectRatio="xMidYMin slice" so marigold circles stay round on every screen width.
 */
export function ToranGarland() {
  const scallops = 7;
  const width = 770;
  const seg = width / scallops;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 overflow-hidden"
    >
      <svg
        viewBox={`0 0 ${width} 84`}
        preserveAspectRatio="xMidYMin slice"
        className="h-14 w-full sm:h-18"
      >
        <defs>
          <radialGradient id="marigold" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fbd27a" />
            <stop offset="55%" stopColor="#f2b13d" />
            <stop offset="100%" stopColor="#e8832d" />
          </radialGradient>
        </defs>

        {/* Top mango-leaf & gold cord */}
        <rect x="0" y="0" width={width} height="6" fill="#e8a33d" opacity="0.85" />

        {Array.from({ length: scallops }).map((_, i) => {
          const x0 = i * seg;
          const xMid = x0 + seg / 2;
          const x1 = x0 + seg;

          return (
            <g key={i}>
              {/* Scalloped gold strand */}
              <path
                d={`M ${x0} 6 Q ${xMid} 48 ${x1} 6`}
                fill="none"
                stroke="#e8a33d"
                strokeWidth="2.2"
                opacity="0.85"
              />
              {/* Mango leaves flanking the center */}
              <path
                d={`M ${xMid - 14} 24 Q ${xMid - 18} 38 ${xMid - 10} 42 Q ${xMid - 6} 34 ${xMid - 14} 24 Z`}
                fill="#4d7c4a"
                opacity="0.9"
              />
              <path
                d={`M ${xMid + 14} 24 Q ${xMid + 18} 38 ${xMid + 10} 42 Q ${xMid + 6} 34 ${xMid + 14} 24 Z`}
                fill="#4d7c4a"
                opacity="0.9"
              />
              {/* Round marigold flowers along the curve */}
              <circle cx={x0 + seg * 0.25} cy="21" r="6.5" fill="url(#marigold)" />
              <circle cx={xMid} cy="29" r="9.5" fill="url(#marigold)" />
              <circle cx={x0 + seg * 0.75} cy="21" r="6.5" fill="url(#marigold)" />
              {/* Hanging marigold tassel */}
              <line
                x1={xMid}
                y1="38"
                x2={xMid}
                y2="56"
                stroke="#e8a33d"
                strokeWidth="1.5"
              />
              <circle cx={xMid} cy="60" r="5" fill="#e8832d" />
              <circle cx={xMid} cy="69" r="3" fill="#fbd27a" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
