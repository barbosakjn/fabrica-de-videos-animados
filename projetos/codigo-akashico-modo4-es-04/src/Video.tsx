import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CINZEL, CORMORANT, GARAMOND } from "./fonts";
import scenesData from "./scenes.json";
import tsData from "./timestamps.json";

type KB = { scaleFrom: number; scaleTo: number; xFrom: number; xTo: number; yFrom: number; yTo: number };
type Pt = { x: number; y: number } | null;
type Shot = {
  id: number;
  src: string;
  startFrame: number;
  endFrame: number;
  kenBurns: KB;
  candle: Pt;
  rays: Pt;
  punch?: boolean;
};
type Label = { start: number; end: number; label: string | null; color?: string };
type Parchment = { start: number; end: number; top: number; height: number; title: string; body: string; highlight?: string };
type Word = { index: number; word: string; start: number; end: number };

const SHOTS = scenesData.shots as unknown as Shot[];
const LABELS = scenesData.captionLabels as Label[];
const WORDS = (tsData as { words: Word[] }).words;
const OVERSCAN = 1.5;
const W = 1080;
const H = 1920;

// Tudo abaixo vem de scenes.json (reutilizável para os vídeos 2–10)
type SD = { parchments?: Parchment[]; shakes?: { at: number }[]; shake?: { at: number }; captionKeywordsGold?: string[]; captionTop?: number };
const SD_ = scenesData as unknown as SD;
const PARCHMENTS = (SD_.parchments ?? []) as Parchment[];
const SHAKES = (SD_.shakes ?? (SD_.shake ? [SD_.shake] : [])).map((s) => s.at);
const KEYWORDS = new Set((SD_.captionKeywordsGold ?? []).map((k) => k.toLowerCase()));
const CAPTION_TOP = SD_.captionTop ?? 1062;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

const noise1 = (x: number, seed = 0) => {
  const i = Math.floor(x);
  const f = x - i;
  const h = (n: number) => {
    const s = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const u = f * f * (3 - 2 * f);
  return lerp(h(i), h(i + 1), u);
};

type Cam = { scale: number; x: number; y: number; punch: number };

const cameraFor = (shot: Shot, frame: number): Cam => {
  const len = Math.max(1, shot.endFrame - shot.startFrame);
  const local = frame - shot.startFrame;
  const p = clamp01(local / len);
  const kb = shot.kenBurns;
  const punch = shot.punch && local < 3 ? 1 + 0.04 * (1 - local / 3) : 1;
  return {
    scale: lerp(kb.scaleFrom, kb.scaleTo, p),
    x: lerp(kb.xFrom, kb.xTo, p),
    y: lerp(kb.yFrom, kb.yTo, p),
    punch,
  };
};

const mapPoint = (pt: { x: number; y: number }, cam: Cam, shakeX: number, shakeY: number) => {
  const s = cam.scale * cam.punch;
  const ix = (pt.x - 0.5) * W * OVERSCAN;
  const iy = (pt.y - 0.5) * H * OVERSCAN;
  return {
    x: W / 2 + ix * s + cam.x + shakeX,
    y: H / 2 + iy * s + cam.y + shakeY,
  };
};

const Illustration: React.FC<{ shot: Shot; cam: Cam; shakeX: number; shakeY: number }> = ({ shot, cam, shakeX, shakeY }) => {
  const s = cam.scale * cam.punch;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#2a1c0c" }}>
      <Img
        src={staticFile(shot.src)}
        style={{
          position: "absolute",
          left: `${((1 - OVERSCAN) / 2) * 100}%`,
          top: `${((1 - OVERSCAN) / 2) * 100}%`,
          width: `${OVERSCAN * 100}%`,
          height: `${OVERSCAN * 100}%`,
          objectFit: "cover",
          transform: `translate(${cam.x + shakeX}px, ${cam.y + shakeY}px) scale(${s})`,
          transformOrigin: "center center",
        }}
      />
    </AbsoluteFill>
  );
};

const CandleFlicker: React.FC<{ shot: Shot; cam: Cam; frame: number; shakeX: number; shakeY: number }> = ({
  shot,
  cam,
  frame,
  shakeX,
  shakeY,
}) => {
  if (!shot.candle) return null;
  const t = frame / 30;
  const fl =
    0.5 +
    0.2 * Math.sin(t * 2 * Math.PI * 2.3 + shot.id) +
    0.13 * Math.sin(t * 2 * Math.PI * 5.7 + 1.3 * shot.id) +
    0.09 * Math.sin(t * 2 * Math.PI * 11.1 + 0.7) +
    0.16 * (noise1(t * 9, shot.id) - 0.5) * 2;
  const f = clamp01(fl);
  const p = mapPoint(shot.candle, cam, shakeX, shakeY);
  const r = 330 + 90 * f;
  const sway = Math.sin(t * 2 * Math.PI * 3.1 + shot.id) * 6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      <div
        style={{
          position: "absolute",
          left: p.x - r + sway,
          top: p.y - r * 1.05,
          width: r * 2,
          height: r * 2.1,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(255,196,96,${0.3 + 0.32 * f}) 0%, rgba(255,160,60,${0.16 + 0.2 * f}) 32%, rgba(255,130,40,0) 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: p.x - 70 + sway,
          top: p.y - 110,
          width: 140,
          height: 190,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, rgba(255,240,190,${0.35 + 0.4 * f}) 0%, rgba(255,190,80,${0.2 + 0.25 * f}) 45%, rgba(255,150,40,0) 75%)`,
          transform: `scale(${0.9 + 0.2 * f}, ${0.92 + 0.26 * f})`,
        }}
      />
    </AbsoluteFill>
  );
};

const GodRays: React.FC<{ shot: Shot; cam: Cam; frame: number; shakeX: number; shakeY: number }> = ({
  shot,
  cam,
  frame,
  shakeX,
  shakeY,
}) => {
  if (!shot.rays) return null;
  const local = frame - shot.startFrame;
  const len = shot.endFrame - shot.startFrame;
  const prog = local / len;
  const t = frame / 30;
  const origin = mapPoint(shot.rays, cam, shakeX, shakeY);
  const beams = [
    { off: -120, w: 150, a: 0.2, ph: 0 },
    { off: 90, w: 90, a: 0.26, ph: 1.7 },
    { off: 260, w: 210, a: 0.16, ph: 3.1 },
    { off: 470, w: 70, a: 0.24, ph: 4.4 },
    { off: 620, w: 160, a: 0.14, ph: 2.2 },
  ];
  const slide = prog * 260 - 130;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: origin.x - 900 + slide,
          top: origin.y - 300,
          width: 1800,
          height: 2600,
          transform: "rotate(24deg)",
          transformOrigin: "50% 0%",
        }}
      >
        {beams.map((b, i) => {
          const breathe = 0.7 + 0.3 * Math.sin(t * 1.3 + b.ph);
          const drift = Math.sin(t * 0.9 + b.ph) * 30;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 900 + b.off + drift,
                top: 0,
                width: b.w,
                height: 2600,
                background: `linear-gradient(90deg, rgba(255,226,150,0) 0%, rgba(255,226,150,${b.a * breathe}) 50%, rgba(255,226,150,0) 100%)`,
                filter: "blur(6px)",
                maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.75) 45%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.75) 45%, rgba(0,0,0,0) 100%)",
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const rnd = (i: number, n: number) => {
  const s = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const PARTICLES = Array.from({ length: 58 }, (_, i) => {
  const depth = i % 3;
  return {
    x: rnd(i, 1) * W,
    y: rnd(i, 2) * (H + 200),
    depth,
    size: depth === 0 ? 2.4 + rnd(i, 3) * 1.6 : depth === 1 ? 4 + rnd(i, 3) * 1.8 : 5.5 + rnd(i, 3) * 2,
    speed: (depth === 0 ? 22 : depth === 1 ? 36 : 52) + rnd(i, 4) * 14,
    drift: 14 + rnd(i, 5) * 26,
    freq: 0.35 + rnd(i, 6) * 0.6,
    phase: rnd(i, 7) * Math.PI * 2,
    opacity: depth === 0 ? 0.6 + rnd(i, 8) * 0.25 : depth === 1 ? 0.75 + rnd(i, 8) * 0.2 : 0.82 + rnd(i, 8) * 0.18,
    twinkle: 0.8 + rnd(i, 9) * 1.6,
  };
});

const Particles: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / 30;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      {PARTICLES.map((p, i) => {
        const span = H + 200;
        let y = p.y - p.speed * t;
        y = ((y % span) + span) % span - 100;
        const x = p.x + Math.sin(t * p.freq * Math.PI * 2 + p.phase) * p.drift + t * (p.depth - 1) * 4;
        const tw = 0.65 + 0.35 * Math.sin(t * p.twinkle * Math.PI * 2 + p.phase);
        const blur = p.depth === 2 ? 1.2 : p.depth === 0 ? 0.4 : 0.6;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - p.size / 2,
              top: y - p.size / 2,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: "rgba(255, 232, 170, 1)",
              opacity: p.opacity * tw,
              filter: `blur(${blur}px)`,
              boxShadow: `0 0 ${p.size * 2.2}px ${p.size * 0.9}px rgba(255, 214, 120, ${0.55 * tw}), 0 0 ${p.size * 5}px ${p.size * 1.6}px rgba(255, 190, 80, ${0.22 * tw})`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background:
        "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 52%, rgba(18,10,3,0.34) 82%, rgba(10,6,2,0.58) 100%), linear-gradient(to bottom, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 52%, rgba(10,6,2,0.30) 66%, rgba(10,6,2,0.22) 100%)",
    }}
  />
);

const Grain: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay", opacity: 0.32 }}>
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 100} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width={W} height={H} filter="url(#grain)" />
    </svg>
  </AbsoluteFill>
);

const ParchmentOverlay: React.FC<{ t: number; card: Parchment }> = ({ t, card }) => {
  const PARCHMENT = card;
  if (t < PARCHMENT.start || t > PARCHMENT.end) return null;
  const inP = ease((t - PARCHMENT.start) / 0.35);
  const outP = ease((PARCHMENT.end - t) / 0.3);
  const vis = Math.min(inP, outP);
  const title = ease((t - PARCHMENT.start - 0.08) / 0.3);
  const body = ease((t - PARCHMENT.start - 0.3) / 0.4);
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        top: PARCHMENT.top,
        height: PARCHMENT.height,
        opacity: vis,
        transform: `translateY(${(1 - inP) * 46 + (1 - outP) * 30}px) scale(${0.94 + 0.06 * vis})`,
        borderRadius: 18,
        background: "radial-gradient(ellipse at 50% 35%, rgba(246,236,208,0.97) 0%, rgba(236,221,182,0.97) 60%, rgba(224,204,156,0.97) 100%)",
        border: "3px solid rgba(168,132,62,0.95)",
        boxShadow: "0 18px 44px rgba(0,0,0,0.55), 0 4px 10px rgba(0,0,0,0.35), inset 0 0 0 7px rgba(236,221,182,1), inset 0 0 0 9px rgba(168,132,62,0.55)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 40px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: CINZEL,
          fontWeight: 700,
          fontSize: 70,
          letterSpacing: 8,
          lineHeight: 1,
          color: "#2a1d10",
          opacity: title,
          transform: `translateY(${(1 - title) * 10}px)`,
        }}
      >
        {card.title}
      </div>
      <div
        style={{
          margin: "12px auto 10px",
          width: 300,
          height: 2,
          background: "linear-gradient(90deg, rgba(168,132,62,0), #a8843e, rgba(168,132,62,0))",
          opacity: title,
        }}
      />
      <div
        style={{
          fontFamily: CORMORANT,
          fontStyle: "italic",
          fontWeight: 600,
          fontSize: 44,
          lineHeight: 1.12,
          color: "#3b2a18",
          opacity: body,
          transform: `translateY(${(1 - body) * 8}px)`,
        }}
      >
        {card.body.split("\n").map((line, li) => {
          const hi = card.highlight;
          const parts = hi && line.includes(hi) ? line.split(hi) : [line];
          return (
            <React.Fragment key={li}>
              {li > 0 ? <br /> : null}
              {parts.map((p, pi) => (
                <React.Fragment key={pi}>
                  {pi > 0 ? <span style={{ color: "#9e1f1a", fontWeight: 700 }}>{hi}</span> : null}
                  {p}
                </React.Fragment>
              ))}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

const norm = (s: string) => s.replace(/[.,;:!?“”"()]+/g, "").toLowerCase();


// Mantém o rótulo em uma linha: se passar da largura útil (960 px), reduz fonte e espaçamento.
const LABEL_MAX_WIDTH = 960;
const labelFitFor = (text: string | null) => {
  const base = { fontSize: 58, letterSpacing: 7 };
  if (!text) return base;
  const chars = text.toUpperCase().length;
  // Cinzel 700 a 58 px com letterSpacing 7: cerca de 41 px por caractere nos rótulos longos.
  const estimated = chars * 41;
  if (estimated <= LABEL_MAX_WIDTH) return base;
  const scale = LABEL_MAX_WIDTH / estimated;
  return { fontSize: Math.round(58 * scale * 10) / 10, letterSpacing: Math.round(7 * scale * 10) / 10 };
};

const Captions: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const label = LABELS.find((l) => t >= l.start && t < l.end) ?? LABELS[LABELS.length - 1];
  let wi = -1;
  for (let i = 0; i < WORDS.length; i++) if (WORDS[i].start <= t + 0.02) wi = i;
  const w = wi >= 0 ? WORDS[wi] : null;
  const next = wi >= 0 && wi + 1 < WORDS.length ? WORDS[wi + 1] : null;
  const visible = !!w && (next ? t < next.start + 0.02 : true);
  const wordText = w ? w.word.replace(/[.,;:!?]+$/g, "") : "";
  const isKey = w ? KEYWORDS.has(norm(w.word)) : false;

  const fw = w ? frame - Math.round(w.start * 30) : 99;
  let pop = 1;
  if (fw <= 0) pop = 0.82;
  else if (fw < 2.5) pop = lerp(0.82, 1.08, ease(fw / 2.5));
  else if (fw < 5) pop = lerp(1.08, 1.0, ease((fw - 2.5) / 2.5));

  const lf = (t - label.start) * 30;
  const lin = ease(lf / 6);

  const labelColor = label.color === "red" ? "#E63946" : "#ffffff";
  const labelFit = labelFitFor(label.label);
  const wordColor = isKey ? "#F5C85B" : "#ffffff";
  const shadow =
    "0 4px 12px rgba(0,0,0,0.95), 0 0 26px rgba(0,0,0,0.8), 0 0 4px rgba(0,0,0,1), 0 2px 0 rgba(0,0,0,0.9)";

  const top = CAPTION_TOP;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {label.label ? (
        <div
          style={{
            position: "absolute",
            left: 60,
            right: 60,
            top,
            textAlign: "center",
            fontFamily: CINZEL,
            fontWeight: 700,
            fontSize: labelFit.fontSize,
            letterSpacing: labelFit.letterSpacing,
            whiteSpace: "nowrap",
            color: labelColor,
            textShadow: shadow,
            WebkitTextStroke: label.color === "red" ? "1.5px rgba(40,0,0,0.55)" : "1.5px rgba(0,0,0,0.45)",
            textTransform: "uppercase",
            opacity: 1,
            transform: `translateY(${(1 - lin) * 10}px) scale(${0.96 + 0.04 * lin})`,
          }}
        >
          {label.label}
        </div>
      ) : null}
      {visible ? (
        <div
          style={{
            position: "absolute",
            left: 50,
            right: 50,
            top: top + 90,
            textAlign: "center",
            fontFamily: GARAMOND,
            fontWeight: 700,
            fontSize: 116,
            lineHeight: 1.05,
            color: wordColor,
            textShadow: isKey ? `${shadow}, 0 0 30px rgba(245,200,91,0.55)` : shadow,
            WebkitTextStroke: "1.5px rgba(0,0,0,0.4)",
            transform: `scale(${pop})`,
          }}
        >
          {wordText}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let idx = 0;
  for (let i = 0; i < SHOTS.length; i++) if (frame >= SHOTS[i].startFrame) idx = i;
  const shot = SHOTS[idx];
  const cam = cameraFor(shot, frame);

  let shakeX = 0;
  let shakeY = 0;
  let warmFlash = 0;
  for (const at of SHAKES) {
    const sf = frame - Math.round(at * fps);
    if (sf >= 0 && sf < 9) {
      const decay = Math.exp(-sf / 3.0);
      shakeX += Math.sin(sf * 2.6) * 13 * decay;
      shakeY += Math.cos(sf * 3.4 + 0.8) * 10 * decay;
    }
    if (sf >= 0 && sf < 4) warmFlash = Math.max(warmFlash, 0.19 * (1 - sf / 4));
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#2a1c0c" }}>
      <Audio src={staticFile("narracao.mp3")} />
      <Illustration shot={shot} cam={cam} shakeX={shakeX} shakeY={shakeY} />
      <GodRays shot={shot} cam={cam} frame={frame} shakeX={shakeX} shakeY={shakeY} />
      <CandleFlicker shot={shot} cam={cam} frame={frame} shakeX={shakeX} shakeY={shakeY} />
      <Particles frame={frame} />
      <Vignette />
      <Grain frame={frame} />
      {warmFlash > 0 ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            mixBlendMode: "screen",
            background: "radial-gradient(ellipse at 50% 45%, #fff1cc 0%, #f0c878 70%, #e0a850 100%)",
            opacity: warmFlash,
          }}
        />
      ) : null}
      {PARCHMENTS.map((card, i) => (
        <ParchmentOverlay key={i} t={t} card={card} />
      ))}
      <Captions t={t} frame={frame} />
    </AbsoluteFill>
  );
};
