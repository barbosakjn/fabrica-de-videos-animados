import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export type BgVariant = "A" | "B" | "C";

// 3 clearly distinguishable midnight-blue & gold backgrounds:
// A = Vitral (pure architectural pointed gothic lancet windows, zero wheels/symbols)
// B = Biblioteca (nocturnal teal-blue with tall library arches & bookshelves silhouette)
// C = Vela / Luz Dourada (deep twilight indigo with warm amber-gold candlelight halo & beams)
export const Backgrounds: React.FC<{ variant: BgVariant }> = ({ variant }) => {
  const frame = useCurrentFrame();
  const pulse = interpolate(Math.sin(frame * 0.05), [-1, 1], [0.85, 1.0]);

  const bgGradient =
    variant === "A"
      ? "linear-gradient(180deg, #07112B 0%, #0F204D 45%, #071026 100%)"
      : variant === "B"
      ? "linear-gradient(180deg, #061826 0%, #0F2D45 48%, #071622 100%)"
      : "radial-gradient(circle at 50% 42%, #2B2444 0%, #161836 48%, #0A0E22 100%)";

  return (
    <AbsoluteFill style={{ background: bgGradient, overflow: "hidden" }}>
      {/* === FUNDO A: VITRAL (Pure Architectural Pointed Lancet Arches, NO wheel, NO symbols) === */}
      {variant === "A" && (
        <>
          <div
            style={{
              position: "absolute",
              top: -60,
              left: "50%",
              transform: "translateX(-50%)",
              width: 900,
              height: 760,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(72,126,230,0.22) 0%, rgba(244,201,103,0.08) 45%, rgba(7,17,43,0) 75%)",
            }}
          />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, opacity: 0.42 * pulse }}
          >
            {/* Three tall Gothic pointed lancet stained-glass windows */}
            {[
              { x: 180, w: 220, topY: 140 },
              { x: 540, w: 320, topY: 60 },
              { x: 900, w: 220, topY: 140 },
            ].map((win, idx) => {
              const half = win.w / 2;
              const shoulderY = win.topY + 210;
              return (
                <g key={idx}>
                  {/* Translucent stained-glass lancet fill */}
                  <path
                    d={`M ${win.x - half} 1880 L ${win.x - half} ${shoulderY} Q ${win.x - half} ${win.topY + 55} ${win.x} ${win.topY} Q ${win.x + half} ${win.topY + 55} ${win.x + half} ${shoulderY} L ${win.x + half} 1880 Z`}
                    fill={idx === 1 ? "rgba(244,201,103,0.06)" : "rgba(56,110,210,0.09)"}
                    stroke="#E5BF6A"
                    strokeWidth="2.4"
                  />
                  {/* Inner pointed arch molding */}
                  <path
                    d={`M ${win.x - half + 18} 1860 L ${win.x - half + 18} ${shoulderY + 12} Q ${win.x - half + 18} ${win.topY + 75} ${win.x} ${win.topY + 26} Q ${win.x + half - 18} ${win.topY + 75} ${win.x + half - 18} ${shoulderY + 12} L ${win.x + half - 18} 1860`}
                    fill="none"
                    stroke="#D6AE5A"
                    strokeWidth="1.3"
                    opacity="0.7"
                  />
                  {/* Diamond leaded-glass lattice inside upper arch */}
                  {[0, 1, 2, 3, 4].map((row) => {
                    const y = shoulderY + row * 120;
                    return (
                      <path
                        key={row}
                        d={`M ${win.x - half + 22} ${y} L ${win.x} ${y - 52} L ${win.x + half - 22} ${y} L ${win.x} ${y + 52} Z`}
                        fill="none"
                        stroke="#E5BF6A"
                        strokeWidth="1.1"
                        opacity="0.45"
                      />
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </>
      )}

      {/* === FUNDO B: BIBLIOTECA (Nocturnal Teal-Blue + Tall Library Arches & Bookshelves) === */}
      {variant === "B" && (
        <>
          <div
            style={{
              position: "absolute",
              top: 120,
              left: "50%",
              transform: "translateX(-50%)",
              width: 980,
              height: 980,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(38,132,168,0.22) 0%, rgba(15,45,69,0) 70%)",
            }}
          />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, opacity: 0.44 }}
          >
            {/* Left & right tall classic library bookcase bays */}
            {[40, 810].map((bx, bayIdx) => (
              <g key={bayIdx}>
                <rect
                  x={bx}
                  y="140"
                  width="230"
                  height="1680"
                  rx="16"
                  fill="rgba(7,26,40,0.55)"
                  stroke="#D9B462"
                  strokeWidth="2"
                />
                {/* Bookshelves with subtle vertical book spines */}
                {[280, 440, 600, 760, 920, 1080, 1240, 1400, 1560, 1720].map((sy, sIdx) => (
                  <g key={sy}>
                    <line x1={bx + 10} y1={sy} x2={bx + 220} y2={sy} stroke="#E2BC68" strokeWidth="2.2" />
                    {Array.from({ length: 8 }).map((_, bIdx) => {
                      const bw = 18 + ((bIdx * 7 + sIdx * 3) % 8);
                      const bh = 78 + ((bIdx * 13 + sIdx * 11) % 34);
                      const xPos = bx + 18 + bIdx * 24;
                      return (
                        <rect
                          key={bIdx}
                          x={xPos}
                          y={sy - bh - 2}
                          width={bw}
                          height={bh}
                          rx="2"
                          fill={bIdx % 3 === 0 ? "rgba(226,188,104,0.16)" : "rgba(35,95,128,0.28)"}
                          stroke="rgba(226,188,104,0.45)"
                          strokeWidth="1"
                        />
                      );
                    })}
                  </g>
                ))}
              </g>
            ))}
            {/* Central library hall archway */}
            <path
              d="M 295 1860 L 295 360 Q 540 130 785 360 L 785 1860"
              fill="none"
              stroke="#E6C372"
              strokeWidth="2.4"
              opacity="0.7"
            />
          </svg>
        </>
      )}

      {/* === FUNDO C: VELA / LUZ DOURADA (Deep Twilight Indigo + Warm Amber-Gold Halo & Rays) === */}
      {variant === "C" && (
        <>
          {/* Rich warm golden-amber candlelight aura behind center card */}
          <div
            style={{
              position: "absolute",
              top: 260,
              left: "50%",
              transform: "translateX(-50%)",
              width: 1080,
              height: 1080,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(247,194,88,0.30) 0%, rgba(214,148,54,0.14) 38%, rgba(16,18,40,0) 72%)",
              opacity: pulse,
            }}
          />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, opacity: 0.36 }}
          >
            <defs>
              <linearGradient id="warmRay" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F9D57D" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#F9D57D" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Soft architectural light beams radiating gently from top-center */}
            {[
              "M 540 80 L 40 1880 L 170 1880 Z",
              "M 540 80 L 290 1880 L 430 1880 Z",
              "M 540 80 L 650 1880 L 790 1880 Z",
              "M 540 80 L 910 1880 L 1040 1880 Z",
            ].map((d, i) => (
              <path key={i} d={d} fill="url(#warmRay)" opacity="0.24" />
            ))}
            {/* Clean double golden editorial border frame */}
            <rect
              x="44"
              y="260"
              width="992"
              height="1400"
              rx="40"
              fill="none"
              stroke="#F2C86B"
              strokeWidth="2.2"
              opacity="0.65"
            />
            <rect
              x="58"
              y="274"
              width="964"
              height="1372"
              rx="32"
              fill="none"
              stroke="#F2C86B"
              strokeWidth="1"
              strokeDasharray="10 12"
              opacity="0.45"
            />
          </svg>
        </>
      )}

      {/* Gentle floating golden light motes */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {Array.from({ length: 18 }).map((_, i) => {
          const baseX = ((i * 173 + 90) % 960) + 60;
          const baseY = ((i * 239 + 150) % 1600) + 160;
          const y = baseY - ((frame * (0.45 + (i % 3) * 0.2)) % 260);
          const x = baseX + Math.sin(frame * 0.03 + i) * 14;
          const op = interpolate(Math.sin(frame * 0.06 + i * 1.4), [-1, 1], [0.14, 0.55]);
          const r = 2 + (i % 3) * 1.3;
          return <circle key={i} cx={x} cy={y} r={r} fill="#F7D782" opacity={op} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
