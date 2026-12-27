import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export type BgVariant = "A" | "B" | "C";

// 3 alternating midnight-blue & gold backgrounds with stained-glass (vitral), library (biblioteca), and candlelight motifs
export const Backgrounds: React.FC<{ variant: BgVariant }> = ({ variant }) => {
  const frame = useCurrentFrame();
  const slowRot = frame * 0.08;
  const shimmer = interpolate(Math.sin(frame * 0.05), [-1, 1], [0.16, 0.28]);

  const bgGradient =
    variant === "A"
      ? "radial-gradient(circle at 50% 28%, #132856 0%, #091533 52%, #050C1F 100%)"
      : variant === "B"
      ? "radial-gradient(circle at 50% 35%, #182C5E 0%, #0C1838 56%, #060D22 100%)"
      : "radial-gradient(circle at 50% 42%, #1E325F 0%, #0E1B3A 55%, #071024 100%)";

  return (
    <AbsoluteFill style={{ background: bgGradient, overflow: "hidden" }}>
      {/* Subtle golden aura top */}
      <div
        style={{
          position: "absolute",
          top: -120,
          left: "50%",
          transform: "translateX(-50%)",
          width: 920,
          height: 920,
          borderRadius: "50%",
          background:
            variant === "C"
              ? "radial-gradient(circle, rgba(242,198,104,0.20) 0%, rgba(242,198,104,0) 68%)"
              : "radial-gradient(circle, rgba(218,175,85,0.14) 0%, rgba(218,175,85,0) 68%)",
        }}
      />

      {/* Variant A: Gothic Vitral Rose Window geometry */}
      {variant === "A" && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, opacity: shimmer }}
        >
          <g transform={`translate(540, 420) rotate(${slowRot})`}>
            <circle r="430" fill="none" stroke="#E8C26A" strokeWidth="2.5" />
            <circle r="340" fill="none" stroke="#E8C26A" strokeWidth="1.5" strokeDasharray="8 10" />
            <circle r="210" fill="none" stroke="#E8C26A" strokeWidth="1.5" />
            {Array.from({ length: 12 }).map((_, i) => {
              const ang = (i * 30 * Math.PI) / 180;
              return (
                <g key={i} transform={`rotate(${i * 30})`}>
                  <line x1="0" y1="-210" x2="0" y2="-430" stroke="#E8C26A" strokeWidth="1.4" />
                  <path
                    d="M -32 -340 Q 0 -410 32 -340"
                    fill="none"
                    stroke="#F4D484"
                    strokeWidth="1.6"
                  />
                  <circle cx={Math.cos(ang) * 0} cy={-275} r="10" fill="none" stroke="#E8C26A" strokeWidth="1.2" />
                </g>
              );
            })}
          </g>
          {/* Cathedral pointed arch frame */}
          <path
            d="M 70 1860 L 70 480 Q 70 140 540 70 Q 1010 140 1010 480 L 1010 1860"
            fill="none"
            stroke="#D9B15F"
            strokeWidth="2"
            opacity="0.55"
          />
        </svg>
      )}

      {/* Variant B: Biblioteca (Sacred Library Arches & Bookshelf Columns) */}
      {variant === "B" && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, opacity: 0.22 }}
        >
          {[140, 540, 940].map((cx, idx) => (
            <g key={idx}>
              <path
                d={`M ${cx - 170} 1880 L ${cx - 170} 360 Q ${cx} 160 ${cx + 170} 360 L ${cx + 170} 1880`}
                fill="none"
                stroke="#E5BF6A"
                strokeWidth="2"
              />
              {/* Subtle shelf horizontals */}
              {[520, 720, 920, 1120, 1320, 1520].map((sy) => (
                <line
                  key={sy}
                  x1={cx - 150}
                  y1={sy}
                  x2={cx + 150}
                  y2={sy}
                  stroke="#D6AE5A"
                  strokeWidth="1.2"
                  opacity="0.5"
                />
              ))}
            </g>
          ))}
        </svg>
      )}

      {/* Variant C: Warm Candlelight Cathedral Rays */}
      {variant === "C" && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, opacity: 0.22 }}
        >
          {Array.from({ length: 9 }).map((_, i) => {
            const xTop = 120 + i * 105;
            return (
              <line
                key={i}
                x1="540"
                y1="120"
                x2={xTop}
                y2="1880"
                stroke="#F2C86B"
                strokeWidth="1.5"
                opacity={0.35 + (i % 2) * 0.2}
              />
            );
          })}
          <rect
            x="54"
            y="270"
            width="972"
            height="1380"
            rx="42"
            fill="none"
            stroke="#E8C26A"
            strokeWidth="1.6"
            strokeDasharray="10 12"
            opacity="0.45"
          />
        </svg>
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
          const op = interpolate(Math.sin(frame * 0.06 + i * 1.4), [-1, 1], [0.12, 0.55]);
          const r = 2 + (i % 3) * 1.3;
          return <circle key={i} cx={x} cy={y} r={r} fill="#F7D782" opacity={op} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
