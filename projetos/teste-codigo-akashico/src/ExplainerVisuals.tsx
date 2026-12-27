import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type VisualType =
  | "open_book"
  | "mind_calm"
  | "three_steps"
  | "candle_breath"
  | "clear_question"
  | "journal_notes"
  | "three_pillars"
  | "closing_vitral";

interface Props {
  type: VisualType;
  beatStartFrame: number;
  isFirstBeat: boolean;
}

const GOLD = "#F4C967";
const GOLD_SOFT = "#E5B95A";
const CREAM = "#FAF3E0";

export const ExplainerVisuals: React.FC<Props> = ({
  type,
  beatStartFrame,
  isFirstBeat,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - beatStartFrame);

  // Frame 0 MUST be already filled and legible on beat 1!
  const enterProgress = isFirstBeat
    ? 1
    : spring({
        frame: localFrame,
        fps,
        config: { damping: 16, stiffness: 150, mass: 0.7 },
      });

  const floatY = Math.sin(frame * 0.08) * 5;

  return (
    <div
      style={{
        width: 900,
        height: 410,
        borderRadius: 34,
        background:
          "linear-gradient(155deg, rgba(16, 34, 76, 0.90) 0%, rgba(9, 20, 48, 0.94) 100%)",
        border: "2.5px solid rgba(244, 201, 103, 0.50)",
        boxShadow:
          "0 22px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 232, 175, 0.25)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        transform: `scale(${interpolate(enterProgress, [0, 1], [0.92, 1])})`,
        opacity: interpolate(enterProgress, [0, 1], [0, 1]),
      }}
    >
      {/* Subtle corner filigree accents */}
      <svg
        width="900"
        height="410"
        viewBox="0 0 900 410"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path d="M 22 52 L 22 22 L 52 22" fill="none" stroke={GOLD} strokeWidth="2.5" opacity="0.65" />
        <path d="M 848 22 L 878 22 L 878 52" fill="none" stroke={GOLD} strokeWidth="2.5" opacity="0.65" />
        <path d="M 22 358 L 22 388 L 52 388" fill="none" stroke={GOLD} strokeWidth="2.5" opacity="0.65" />
        <path d="M 848 388 L 878 388 L 878 358" fill="none" stroke={GOLD} strokeWidth="2.5" opacity="0.65" />
      </svg>

      {type === "open_book" && <OpenBookVisual frame={frame} floatY={floatY} />}
      {type === "mind_calm" && <MindCalmVisual localFrame={localFrame} fps={fps} />}
      {type === "three_steps" && <ThreeStepsVisual localFrame={localFrame} fps={fps} />}
      {type === "candle_breath" && <CandleBreathVisual frame={frame} localFrame={localFrame} />}
      {type === "clear_question" && <ClearQuestionVisual localFrame={localFrame} fps={fps} />}
      {type === "journal_notes" && <JournalNotesVisual localFrame={localFrame} fps={fps} />}
      {type === "three_pillars" && <ThreePillarsVisual localFrame={localFrame} fps={fps} />}
      {type === "closing_vitral" && <ClosingVitralVisual frame={frame} />}
    </div>
  );
};

// 1. Open Book (Livro Aberto) + Golden Light Rays (Frame 0 ready!)
const OpenBookVisual: React.FC<{ frame: number; floatY: number }> = ({ frame, floatY }) => {
  const glow = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.55, 0.9]);
  return (
    <svg width="820" height="360" viewBox="0 0 820 360">
      <defs>
        <radialGradient id="bookGlow" cx="50%" cy="55%" r="48%">
          <stop offset="0%" stopColor="#F7D57E" stopOpacity={glow * 0.55} />
          <stop offset="100%" stopColor="#F7D57E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="410" cy="180" r="190" fill="url(#bookGlow)" />
      {/* Ascending golden rays */}
      {[-50, -25, 0, 25, 50].map((deg, idx) => (
        <line
          key={idx}
          x1="410"
          y1="210"
          x2={410 + Math.sin((deg * Math.PI) / 180) * 185}
          y2={210 - Math.cos((deg * Math.PI) / 180) * 185}
          stroke={GOLD}
          strokeWidth={idx === 2 ? 3 : 2}
          strokeLinecap="round"
          opacity={0.45 + (idx === 2 ? 0.3 : 0)}
        />
      ))}
      <g transform={`translate(410, ${215 + floatY})`}>
        {/* Book cover base */}
        <path
          d="M -215 48 Q -105 26 0 56 Q 105 26 215 48 L 200 72 Q 100 50 0 78 Q -100 50 -200 72 Z"
          fill="#1B356A"
          stroke={GOLD}
          strokeWidth="3"
        />
        {/* Left page */}
        <path
          d="M -195 36 Q -98 10 0 42 L 0 -86 Q -98 -114 -185 -82 Z"
          fill="#112550"
          stroke={GOLD}
          strokeWidth="3.2"
        />
        {/* Right page */}
        <path
          d="M 195 36 Q 98 10 0 42 L 0 -86 Q 98 -114 185 -82 Z"
          fill="#142B5C"
          stroke={GOLD}
          strokeWidth="3.2"
        />
        {/* Subtle golden text lines on pages */}
        {[-54, -30, -6, 16].map((ly, i) => (
          <g key={i} opacity="0.7">
            <line x1="-152" y1={ly} x2="-32" y2={ly + 8} stroke={GOLD_SOFT} strokeWidth="3" strokeLinecap="round" />
            <line x1="32" y1={ly + 8} x2="152" y2={ly} stroke={GOLD_SOFT} strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        {/* Spine center */}
        <line x1="0" y1="-86" x2="0" y2="56" stroke={GOLD} strokeWidth="3.5" />
      </g>
      <text
        x="410"
        y="336"
        textAnchor="middle"
        fill={CREAM}
        fontSize="24"
        fontWeight="700"
        letterSpacing="3"
      >
        LIVRO ABERTO • ESCUTA SERENA
      </text>
    </svg>
  );
};

// 2. Mind Forcing Images vs Calm Clarity diagram
const MindCalmVisual: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const split = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 120 } });
  const waveShift = localFrame * 0.25;
  return (
    <svg width="840" height="360" viewBox="0 0 840 360">
      {/* Left panel: Mente forçando (jagged wave) */}
      <g transform={`translate(${interpolate(split, [0, 1], [-40, 0])}, 0)`}>
        <rect x="40" y="54" width="350" height="252" rx="24" fill="rgba(255,110,110,0.08)" stroke="rgba(255,140,140,0.45)" strokeWidth="2" />
        <text x="215" y="102" textAnchor="middle" fill="#FFB2B2" fontSize="24" fontWeight="800">
          ✕ FORÇAR VISÕES
        </text>
        <polyline
          fill="none"
          stroke="#FF9E9E"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={Array.from({ length: 19 })
            .map((_, i) => {
              const x = 76 + i * 15.5;
              const y = 185 + Math.sin(i * 1.9 + waveShift) * 38;
              return `${x},${y}`;
            })
            .join(" ")}
        />
        <text x="215" y="274" textAnchor="middle" fill="#D5DEEE" fontSize="21" fontWeight="600">
          Ruído mental e cobrança
        </text>
      </g>

      {/* Right panel: Escuta calma (smooth golden wave) */}
      <g transform={`translate(${interpolate(split, [0, 1], [40, 0])}, 0)`}>
        <rect x="450" y="54" width="350" height="252" rx="24" fill="rgba(244,201,103,0.10)" stroke={GOLD} strokeWidth="2.5" />
        <text x="625" y="102" textAnchor="middle" fill={GOLD} fontSize="24" fontWeight="800">
          ✦ ACALMAR A MENTE
        </text>
        <path
          d={`M 488 185 Q 556 ${185 - Math.sin(waveShift * 0.4) * 26} 625 185 T 762 185`}
          fill="none"
          stroke={GOLD}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <text x="625" y="274" textAnchor="middle" fill={CREAM} fontSize="21" fontWeight="600">
          Presença e percepção sutil
        </text>
      </g>
    </svg>
  );
};

// 3. Three Steps Roadmap
const ThreeStepsVisual: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const steps = [
    { num: "01", label: "SILÊNCIO", sub: "Respiração" },
    { num: "02", label: "PERGUNTA", sub: "Com clareza" },
    { num: "03", label: "ESCUTA", sub: "E registro" },
  ];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 28, padding: "0 36px" }}>
      {steps.map((s, idx) => {
        const p = spring({
          frame: Math.max(0, localFrame - idx * 8),
          fps,
          config: { damping: 14, stiffness: 150 },
        });
        return (
          <div
            key={s.num}
            style={{
              width: 245,
              height: 255,
              borderRadius: 26,
              background: "linear-gradient(180deg, rgba(244,201,103,0.16) 0%, rgba(15,31,68,0.85) 100%)",
              border: `2.5px solid ${GOLD}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              transform: `translateY(${interpolate(p, [0, 1], [35, 0])}px) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
              opacity: p,
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                background: GOLD,
                color: "#091533",
                fontSize: 30,
                fontWeight: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {s.num}
            </div>
            <div style={{ color: CREAM, fontSize: 28, fontWeight: 800, letterSpacing: 1 }}>
              {s.label}
            </div>
            <div style={{ color: "#C9D7F0", fontSize: 22, fontWeight: 600 }}>{s.sub}</div>
          </div>
        );
      })}
    </div>
  );
};

// 4. Lit Candle (Vela) + Calm Breathing Halo
const CandleBreathVisual: React.FC<{ frame: number; localFrame: number }> = ({ frame, localFrame }) => {
  const breath = interpolate(Math.sin(localFrame * 0.11), [-1, 1], [0.85, 1.15]);
  const flicker = Math.sin(frame * 0.45) * 3;
  return (
    <svg width="820" height="360" viewBox="0 0 820 360">
      <defs>
        <radialGradient id="flameAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE189" stopOpacity="0.6" />
          <stop offset="60%" stopColor="#F2B94B" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#F2B94B" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Expanding breathing circles */}
      <circle cx="270" cy="175" r={118 * breath} fill="url(#flameAura)" />
      <circle cx="270" cy="175" r={92 * breath} fill="none" stroke={GOLD} strokeWidth="2" opacity="0.55" />
      <circle cx="270" cy="175" r={126 * breath} fill="none" stroke={GOLD} strokeWidth="1.4" opacity="0.3" strokeDasharray="8 8" />

      {/* Candle body */}
      <rect x="242" y="180" width="56" height="122" rx="10" fill="#F5E9CE" stroke={GOLD} strokeWidth="3" />
      {/* Wax drip */}
      <path d="M 242 192 Q 254 212 260 194 Q 272 206 280 190 L 298 190" fill="none" stroke="#E2CFA6" strokeWidth="4" />
      {/* Holder */}
      <ellipse cx="270" cy="306" rx="64" ry="12" fill="#C99B3B" stroke="#F7D885" strokeWidth="2" />
      {/* Wick */}
      <line x1="270" y1="180" x2="270" y2="165" stroke="#2D2418" strokeWidth="3" />
      {/* Animated Flame */}
      <path
        d={`M 270 166 Q ${246 + flicker} 135 270 96 Q ${294 + flicker} 135 270 166 Z`}
        fill="#F8B941"
      />
      <path
        d={`M 270 162 Q ${258 + flicker * 0.5} 142 270 116 Q ${282 + flicker * 0.5} 142 270 162 Z`}
        fill="#FFF3C4"
      />

      {/* Right side explanatory text */}
      <g transform="translate(430, 122)">
        <text x="0" y="0" fill={GOLD} fontSize="24" fontWeight="800" letterSpacing="2">
          PASSO 1 • PRESENÇA
        </text>
        <text x="0" y="52" fill={CREAM} fontSize="34" fontWeight="800">
          Inspire devagar.
        </text>
        <text x="0" y="98" fill="#CBD8F0" fontSize="26" fontWeight="600">
          Acalme o ritmo antes
        </text>
        <text x="0" y="134" fill="#CBD8F0" fontSize="26" fontWeight="600">
          de iniciar sua prática.
        </text>
      </g>
    </svg>
  );
};

// 5. Clear Question on Sacred Book Card
const ClearQuestionVisual: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const pop = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 36,
        padding: "0 46px",
        transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
      }}
    >
      {/* Question emblem */}
      <div
        style={{
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(244,201,103,0.28) 0%, rgba(244,201,103,0.06) 100%)",
          border: `3px solid ${GOLD}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 82,
          fontWeight: 900,
          color: GOLD,
          flexShrink: 0,
        }}
      >
        ?
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ color: GOLD, fontSize: 23, fontWeight: 800, letterSpacing: 2 }}>
          PASSO 2 • INTENÇÃO OBJETIVA
        </div>
        <div style={{ color: CREAM, fontSize: 34, fontWeight: 800, lineHeight: 1.2 }}>
          Faça uma única pergunta clara
        </div>
        <div
          style={{
            display: "inline-flex",
            padding: "10px 20px",
            borderRadius: 14,
            background: "rgba(244,201,103,0.14)",
            border: "1.5px solid rgba(244,201,103,0.45)",
            color: "#F6DF9C",
            fontSize: 24,
            fontWeight: 700,
            width: "fit-content",
          }}
        >
          Sem cobrar imagens ou visões
        </div>
      </div>
    </div>
  );
};

// 6. Notebook / Journal with self-drawing golden lines
const JournalNotesVisual: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const lineProgress = (idx: number) =>
    interpolate(localFrame, [idx * 7, idx * 7 + 16], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <svg width="820" height="360" viewBox="0 0 820 360">
      {/* Notebook cover & pages */}
      <g transform="translate(80, 46)">
        <rect x="0" y="0" width="230" height="268" rx="18" fill="#172F62" stroke={GOLD} strokeWidth="3.5" />
        <rect x="18" y="0" width="14" height="268" fill={GOLD} opacity="0.85" />
        {/* Self-drawing golden lines */}
        {[58, 98, 138, 178, 218].map((y, idx) => (
          <line
            key={idx}
            x1="54"
            y1={y}
            x2={54 + 144 * lineProgress(idx)}
            y2={y}
            stroke={idx === 0 ? GOLD : CREAM}
            strokeWidth={idx === 0 ? 5 : 3.5}
            strokeLinecap="round"
            opacity={0.9}
          />
        ))}
      </g>
      <g transform="translate(360, 108)">
        <text x="0" y="0" fill={GOLD} fontSize="24" fontWeight="800" letterSpacing="2">
          PASSO 3 • REGISTRO
        </text>
        <text x="0" y="54" fill={CREAM} fontSize="34" fontWeight="800">
          Escuta sutil + Caderno
        </text>
        <text x="0" y="102" fill="#CBD8F0" fontSize="25" fontWeight="600">
          Anote palavras, sensações ou
        </text>
        <text x="0" y="138" fill="#CBD8F0" fontSize="25" fontWeight="600">
          percepções logo após a prática.
        </text>
      </g>
    </svg>
  );
};

// 7. Three Pillars Triad with custom golden vector SVG icons (Vela · Livro · Caderno)
const ThreePillarsVisual: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const pillars = [
    { kind: "candle", title: "Silêncio", delay: 0 },
    { kind: "book", title: "Intenção", delay: 14 },
    { kind: "journal", title: "Escuta", delay: 28 },
  ] as const;

  const renderIcon = (kind: "candle" | "book" | "journal") => {
    if (kind === "candle") {
      return (
        <svg width="86" height="86" viewBox="0 0 86 86">
          <path d="M 43 10 Q 56 26 43 38 Q 30 26 43 10 Z" fill="#F8C858" />
          <path d="M 43 18 Q 49 27 43 35 Q 37 27 43 18 Z" fill="#FFF4C8" />
          <rect x="31" y="40" width="24" height="32" rx="5" fill="#F5E9CE" stroke={GOLD} strokeWidth="2.5" />
          <ellipse cx="43" cy="74" rx="22" ry="5" fill={GOLD} />
        </svg>
      );
    }
    if (kind === "book") {
      return (
        <svg width="86" height="86" viewBox="0 0 86 86">
          <path d="M 10 62 Q 26 54 43 64 L 43 24 Q 26 14 10 22 Z" fill="#173066" stroke={GOLD} strokeWidth="3" />
          <path d="M 76 62 Q 60 54 43 64 L 43 24 Q 60 14 76 22 Z" fill="#1E3C7B" stroke={GOLD} strokeWidth="3" />
          <line x1="18" y1="34" x2="35" y2="38" stroke={GOLD_SOFT} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="18" y1="45" x2="35" y2="49" stroke={GOLD_SOFT} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="51" y1="38" x2="68" y2="34" stroke={GOLD_SOFT} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="51" y1="49" x2="68" y2="45" stroke={GOLD_SOFT} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    }
    return (
      <svg width="86" height="86" viewBox="0 0 86 86">
        <rect x="18" y="14" width="48" height="58" rx="8" fill="#173066" stroke={GOLD} strokeWidth="3" />
        <line x1="28" y1="14" x2="28" y2="72" stroke={GOLD} strokeWidth="3" />
        <line x1="36" y1="30" x2="56" y2="30" stroke={CREAM} strokeWidth="2.8" strokeLinecap="round" />
        <line x1="36" y1="42" x2="56" y2="42" stroke={CREAM} strokeWidth="2.8" strokeLinecap="round" />
        <line x1="36" y1="54" x2="49" y2="54" stroke={GOLD} strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
      {pillars.map((p) => {
        const active = spring({
          frame: Math.max(0, localFrame - p.delay),
          fps,
          config: { damping: 14, stiffness: 150 },
        });
        return (
          <div
            key={p.title}
            style={{
              width: 245,
              height: 248,
              borderRadius: 28,
              background: "linear-gradient(180deg, rgba(244,201,103,0.14) 0%, rgba(15,31,68,0.85) 100%)",
              border: `2.5px solid rgba(244,201,103,${0.4 + active * 0.6})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              transform: `scale(${interpolate(active, [0, 1], [0.88, 1])})`,
              boxShadow: `0 0 ${active * 28}px rgba(244,201,103,0.22)`,
            }}
          >
            {renderIcon(p.kind)}
            <div style={{ color: GOLD, fontSize: 30, fontWeight: 800 }}>{p.title}</div>
          </div>
        );
      })}
    </div>
  );
};

// 8. Closing Radiant Vitral + Open Book Reflective Emblem (NO CTA)
const ClosingVitralVisual: React.FC<{ frame: number }> = ({ frame }) => {
  const rot = frame * 0.25;
  const pulse = interpolate(Math.sin(frame * 0.09), [-1, 1], [0.92, 1.06]);
  return (
    <svg width="820" height="360" viewBox="0 0 820 360">
      <defs>
        <radialGradient id="closingGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F8D882" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F8D882" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="410" cy="160" r={150 * pulse} fill="url(#closingGlow)" />
      {/* Rotating Vitral Rose */}
      <g transform={`translate(410, 160) rotate(${rot})`} opacity="0.7">
        <circle r="118" fill="none" stroke={GOLD} strokeWidth="2.5" />
        <circle r="84" fill="none" stroke={GOLD} strokeWidth="1.6" strokeDasharray="6 8" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1="-84"
            x2="0"
            y2="-118"
            stroke={GOLD}
            strokeWidth="2.2"
            transform={`rotate(${i * 45})`}
          />
        ))}
      </g>
      {/* Center Open Book silhouette */}
      <g transform="translate(410, 168)">
        <path d="M -68 24 Q -34 10 0 26 L 0 -32 Q -34 -46 -64 -30 Z" fill="#102552" stroke={GOLD} strokeWidth="3" />
        <path d="M 68 24 Q 34 10 0 26 L 0 -32 Q 34 -46 64 -30 Z" fill="#163066" stroke={GOLD} strokeWidth="3" />
        <line x1="0" y1="-32" x2="0" y2="26" stroke={GOLD} strokeWidth="3" />
      </g>
      <text
        x="410"
        y="324"
        textAnchor="middle"
        fill={GOLD}
        fontSize="26"
        fontWeight="800"
        letterSpacing="3"
      >
        SILÊNCIO • RESPEITO • CLAREZA
      </text>
    </svg>
  );
};
