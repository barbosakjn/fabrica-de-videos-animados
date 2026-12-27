import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CINZEL, CORMORANT, GARAMOND } from "./fonts";
import scenesData from "./scenes.json";
import tsData from "./timestamps.json";

type KB = { scaleFrom: number; scaleTo: number; xFrom: number; xTo: number; yFrom: number; yTo: number };
type Shot = {
  id: number;
  type: string;
  src?: string;
  start: number;
  end: number;
  kenBurns?: KB;
};
type Label = { start: number; end: number; label: string | null; color?: string };
type Word = { index: number; word: string; start: number; end: number };

const SHOTS = scenesData.shots as Shot[];
const LABELS = scenesData.captionLabels as Label[];
const WORDS = (tsData as { words: Word[] }).words;
const DISSOLVE = 0.5;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};

const KenBurns: React.FC<{ shot: Shot; t: number }> = ({ shot, t }) => {
  const kb = shot.kenBurns!;
  // movimento contínuo: progride do início do plano até o fim da dissolvência de saída
  const p = clamp01((t - shot.start) / Math.max(0.1, shot.end + DISSOLVE - shot.start));
  const scale = kb.scaleFrom + (kb.scaleTo - kb.scaleFrom) * p;
  const x = kb.xFrom + (kb.xTo - kb.xFrom) * p;
  const y = kb.yFrom + (kb.yTo - kb.yFrom) * p;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#1a120a" }}>
      <Img
        src={staticFile(shot.src!)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translate(${x}px, ${y}px)`,
        }}
      />
      {/* vinheta suave para leitura da legenda, sem escurecer o quadro inteiro */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 55%, rgba(20,12,4,0.28) 100%), linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(10,6,2,0.42) 72%, rgba(10,6,2,0.30) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const ParchmentBase: React.FC<{ children: React.ReactNode; t: number; start: number }> = ({ children, t, start }) => {
  const p = clamp01((t - start) / 4.2);
  const scale = 1.0 + 0.025 * p;
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, #f3e6c4 0%, #ead9ae 55%, #dcc794 100%)",
        transform: `scale(${scale})`,
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(0deg, rgba(120,90,40,0.025) 0px, rgba(120,90,40,0.025) 1px, rgba(0,0,0,0) 1px, rgba(0,0,0,0) 4px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 54,
          right: 54,
          top: 300,
          bottom: 300,
          border: "3px solid rgba(168,132,62,0.85)",
          boxShadow: "inset 0 0 0 10px rgba(243,230,196,0.0), inset 0 0 0 13px rgba(168,132,62,0.45)",
        }}
      />
      {[
        { left: 40, top: 286 },
        { right: 40, top: 286 },
        { left: 40, bottom: 286 },
        { right: 40, bottom: 286 },
      ].map((pos, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            ...pos,
            width: 28,
            height: 28,
            transform: "rotate(45deg)",
            background: "#b8923f",
            border: "3px solid #e9d7a6",
          }}
        />
      ))}
      {children}
    </AbsoluteFill>
  );
};

const reveal = (t: number, at: number, dur = 0.45) => ease((t - at) / dur);

const DefinitionCard: React.FC<{ t: number; start: number }> = ({ t, start }) => {
  const h = reveal(t, start + 0.15);
  const w = reveal(t, start + 0.45, 0.6);
  const d = reveal(t, start + 0.95, 0.6);
  const line = reveal(t, start + 0.7, 0.6);
  return (
    <ParchmentBase t={t} start={start}>
      <div style={{ position: "absolute", left: 110, right: 110, top: 400, textAlign: "center" }}>
        <div
          style={{
            fontFamily: CINZEL,
            fontWeight: 700,
            fontSize: 40,
            letterSpacing: 10,
            color: "#9e1f1a",
            opacity: h,
            transform: `translateY(${(1 - h) * 14}px)`,
          }}
        >
          SUBSTANTIVO · O LIMIAR DA ESCUTA
        </div>
        <div
          style={{
            marginTop: 46,
            fontFamily: CINZEL,
            fontWeight: 700,
            fontSize: 168,
            letterSpacing: 6,
            color: "#2a1d10",
            opacity: w,
            transform: `translateY(${(1 - w) * 18}px)`,
          }}
        >
          SILÊNCIO
        </div>
        <div
          style={{
            margin: "34px auto 0",
            width: `${line * 420}px`,
            height: 3,
            background: "linear-gradient(90deg, rgba(168,132,62,0), #a8843e, rgba(168,132,62,0))",
          }}
        />
        <div
          style={{
            marginTop: 44,
            fontFamily: CORMORANT,
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: 76,
            lineHeight: 1.22,
            color: "#3b2a18",
            opacity: d,
            transform: `translateY(${(1 - d) * 16}px)`,
          }}
        >
          O limiar onde cessa o ruído da mente
          <br />e começa a <span style={{ color: "#9e1f1a", fontWeight: 700 }}>escuta interior</span>.
        </div>
      </div>
    </ParchmentBase>
  );
};

const CompareCard: React.FC<{ t: number; start: number }> = ({ t, start }) => {
  const h = reveal(t, start + 0.1);
  const l = reveal(t, start + 0.45, 0.55);
  const r = reveal(t, start + 1.05, 0.55);
  const xl = reveal(t, start + 0.8, 0.35);
  const ck = reveal(t, start + 1.45, 0.35);
  const col = (opacity: number): React.CSSProperties => ({
    width: 400,
    textAlign: "center",
    opacity,
    transform: `translateY(${(1 - opacity) * 20}px)`,
  });
  return (
    <ParchmentBase t={t} start={start}>
      <div style={{ position: "absolute", left: 100, right: 100, top: 380, textAlign: "center" }}>
        <div
          style={{
            fontFamily: CINZEL,
            fontWeight: 700,
            fontSize: 50,
            letterSpacing: 8,
            color: "#9e1f1a",
            opacity: h,
          }}
        >
          O QUE DESTRAVA A ESCUTA
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 40, marginTop: 90 }}>
          <div style={col(l)}>
            <div
              style={{
                margin: "0 auto",
                width: 250,
                height: 250,
                borderRadius: "50%",
                border: "8px solid #a8843e",
                background: "radial-gradient(circle at 40% 35%, #8d8a86, #4d4a48)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 10px 24px rgba(60,40,10,0.25)",
              }}
            >
              <span style={{ fontFamily: CINZEL, fontSize: 130, color: "#f4ead2", opacity: xl, lineHeight: 1 }}>✗</span>
            </div>
            <div style={{ marginTop: 36, fontFamily: CINZEL, fontWeight: 700, fontSize: 58, color: "#4d4a48", lineHeight: 1.15 }}>
              FORÇAR
              <br />
              IMAGENS
            </div>
          </div>
          <div style={{ ...col(Math.min(l, r)), width: 60, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 95 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "#9e1f1a",
                color: "#f4ead2",
                fontFamily: CINZEL,
                fontWeight: 700,
                fontSize: 26,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              VS
            </div>
          </div>
          <div style={col(r)}>
            <div
              style={{
                margin: "0 auto",
                width: 250,
                height: 250,
                borderRadius: "50%",
                border: "8px solid #a8843e",
                background: "radial-gradient(circle at 40% 35%, #d9b25a, #9c7426)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 10px 24px rgba(60,40,10,0.25)",
              }}
            >
              <span style={{ fontFamily: CINZEL, fontSize: 140, color: "#fff8e6", opacity: ck, lineHeight: 1 }}>✓</span>
            </div>
            <div style={{ marginTop: 36, fontFamily: CINZEL, fontWeight: 700, fontSize: 50, color: "#7a1a16", lineHeight: 1.18 }}>
              CALMA, ORAÇÃO
              <br />E ATENÇÃO
              <br />
              INTERIOR
            </div>
          </div>
        </div>
      </div>
    </ParchmentBase>
  );
};

const BlackTurnCard: React.FC<{ t: number; start: number }> = ({ t, start }) => {
  const a = reveal(t, start + 0.25, 0.5);
  const b = reveal(t, start + 0.7, 0.5);
  const line = reveal(t, start + 0.55, 0.6);
  return (
    <AbsoluteFill style={{ backgroundColor: "#050404" }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 48%, rgba(120,30,20,0.16) 0%, rgba(0,0,0,0) 60%)",
        }}
      />
      <div style={{ position: "absolute", left: 80, right: 80, top: 760, textAlign: "center" }}>
        <div
          style={{
            fontFamily: CINZEL,
            fontWeight: 600,
            fontSize: 92,
            letterSpacing: 10,
            color: "#f1e6cf",
            opacity: a,
            transform: `translateY(${(1 - a) * 14}px)`,
          }}
        >
          O SILÊNCIO
        </div>
        <div
          style={{
            margin: "30px auto",
            width: `${line * 360}px`,
            height: 2,
            background: "linear-gradient(90deg, rgba(190,150,70,0), #c8a24e, rgba(190,150,70,0))",
          }}
        />
        <div
          style={{
            fontFamily: CINZEL,
            fontWeight: 700,
            fontSize: 70,
            letterSpacing: 4,
            whiteSpace: "nowrap",
            color: "#d8231d",
            opacity: b,
            transform: `translateY(${(1 - b) * 14}px)`,
            textShadow: "0 0 26px rgba(216,35,29,0.35)",
          }}
        >
          NÃO É UM FRACASSO
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ShotLayer: React.FC<{ shot: Shot; t: number }> = ({ shot, t }) => {
  if (shot.type === "illustration") return <KenBurns shot={shot} t={t} />;
  if (shot.type === "black-turn-card") return <BlackTurnCard t={t} start={shot.start} />;
  if (shot.type === "parchment-definition") return <DefinitionCard t={t} start={shot.start} />;
  if (shot.type === "parchment-comparative") return <CompareCard t={t} start={shot.start} />;
  return null;
};

const Captions: React.FC<{ t: number; shot: Shot }> = ({ t, shot }) => {
  let label = LABELS.find((l) => t >= l.start && t < l.end) ?? LABELS[LABELS.length - 1];
  if (!label.label) {
    const li = LABELS.indexOf(label);
    if (li > 0 && t < label.start + 0.35) label = LABELS[li - 1];
  }
  let wi = -1;
  for (let i = 0; i < WORDS.length; i++) {
    if (WORDS[i].start <= t + 0.02) wi = i;
  }
  const w = wi >= 0 ? WORDS[wi] : null;
  const next = wi >= 0 && wi + 1 < WORDS.length ? WORDS[wi + 1] : null;
  const visible = w && (next ? t < next.start + 0.02 : true);
  const wordText = w ? w.word.replace(/[.,;:!?]+$/g, "") : "";
  const since = w ? t - w.start : 0;
  const pop = interpolate(since, [0, 0.08], [0.94, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const onParchment = shot.type.startsWith("parchment");
  const onBlack = shot.type === "black-turn-card";
  const labelColor = onParchment ? "#9e1f1a" : label.color === "red" ? "#ff3b30" : "#ffffff";
  const wordColor = onParchment ? "#2a1d10" : onBlack ? "#ffffff" : "#f3cf7a";
  const shadow = onParchment
    ? "0 1px 0 rgba(255,250,235,0.6)"
    : "0 3px 10px rgba(0,0,0,0.85), 0 0 22px rgba(0,0,0,0.65), 0 0 3px rgba(0,0,0,0.9)";

  // legenda dentro da faixa segura 4:5 (y 285–1635)
  const top = onBlack ? 1180 : onParchment ? 1330 : 1130;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {label.label ? (
        <div
          style={{
            position: "absolute",
            left: 70,
            right: 70,
            top,
            textAlign: "center",
            fontFamily: CINZEL,
            fontWeight: 700,
            fontSize: 58,
            letterSpacing: 7,
            color: labelColor,
            textShadow: shadow,
            textTransform: "uppercase",
          }}
        >
          {label.label}
        </div>
      ) : null}
      {visible ? (
        <div
          style={{
            position: "absolute",
            left: 60,
            right: 60,
            top: top + (label.label ? 92 : 0),
            textAlign: "center",
            fontFamily: GARAMOND,
            fontWeight: 700,
            fontSize: 112,
            lineHeight: 1.05,
            color: wordColor,
            textShadow: shadow,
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
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const total = durationInFrames / fps;

  // plano atual = último cujo início já passou
  let idx = 0;
  for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i].start) idx = i;
  const current = SHOTS[idx];
  const prev = idx > 0 ? SHOTS[idx - 1] : null;

  let prevOpacity = 0;
  let blackVeil = 0;
  let flash = 0;
  if (prev) {
    const intoBlack = current.type === "black-turn-card";
    const outOfBlack = prev.type === "black-turn-card";
    const d = intoBlack || outOfBlack ? 0.35 : DISSOLVE;
    const p = clamp01((t - current.start) / d);
    prevOpacity = 1 - p;
    if (intoBlack) blackVeil = 0; // o próprio cartão preto entra por dissolvência
    if (outOfBlack) {
      // clarão dourado pontual na saída do cartão preto
      flash = Math.sin(Math.PI * clamp01((t - current.start) / 0.55)) * 0.55;
    }
  }

  const endFade = interpolate(t, [total - 0.3, total], [0, 0.55], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("narracao.mp3")} />
      {prev && prevOpacity > 0 ? (
        <AbsoluteFill>
          <ShotLayer shot={prev} t={t} />
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{ opacity: prev ? 1 - prevOpacity : 1 }}>
        <ShotLayer shot={current} t={t} />
      </AbsoluteFill>
      {blackVeil > 0 ? <AbsoluteFill style={{ backgroundColor: "#000", opacity: blackVeil }} /> : null}
      <Captions t={t} shot={prev && prevOpacity > 0.5 ? prev : current} />
      {flash > 0 ? (
        <AbsoluteFill
          style={{
            background: "radial-gradient(ellipse at 50% 45%, #fff4d6 0%, #f2d38a 60%, #e8c06a 100%)",
            opacity: flash,
          }}
        />
      ) : null}
      {endFade > 0 ? <AbsoluteFill style={{ backgroundColor: "#000", opacity: endFade }} /> : null}
    </AbsoluteFill>
  );
};
