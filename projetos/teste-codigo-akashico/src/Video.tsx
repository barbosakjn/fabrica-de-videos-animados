import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import beatsData from "./beats.json";
import timestampsData from "./timestamps.json";
import { Backgrounds, BgVariant } from "./Backgrounds";
import { ExplainerVisuals, VisualType } from "./ExplainerVisuals";
import { Captions, WordTimestamp } from "./Captions";

const { fontFamily: jakartaFont } = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: cinzelFont } = loadCinzel("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

interface Beat {
  id: number;
  startSec: number;
  endSec: number;
  badge: string;
  headline: string;
  pose: string;
  bg: BgVariant;
  visual: VisualType;
  enterWordIdx: number;
  enterSec: number;
}

const beats = beatsData as Beat[];
const words = timestampsData.words as WordTimestamp[];

function renderHeadline(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <span key={idx} style={{ color: "#F5C965" }}>
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export const CodigoAkashicoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  // Find active beat
  let currentBeat = beats[0];
  for (let i = 0; i < beats.length; i++) {
    if (t >= beats[i].startSec) {
      currentBeat = beats[i];
    }
  }

  const beatStartFrame = Math.round(currentBeat.startSec * fps);
  const localBeatFrame = Math.max(0, frame - beatStartFrame);
  const isFirstBeat = currentBeat.id === 1;

  // Presenter spring pop on beat transitions (Frame 0 already at scale 1!)
  const poseEnter = isFirstBeat
    ? 1
    : spring({
        frame: localBeatFrame,
        fps,
        config: { damping: 14, stiffness: 180, mass: 0.7 },
      });

  const breathe = 1 + Math.sin(frame * 0.085) * 0.012;
  const poseScale = interpolate(poseEnter, [0, 1], [0.91, 1]) * breathe;
  const poseTranslateY = interpolate(poseEnter, [0, 1], [28, 0]);

  const progressPct = Math.min(100, (frame / Math.max(1, durationInFrames - 1)) * 100);

  return (
    <AbsoluteFill
      style={{
        fontFamily: jakartaFont,
        backgroundColor: "#060D22",
        color: "#FAF5E8",
      }}
    >
      {/* Background layer */}
      <Backgrounds variant={currentBeat.bg} />

      {/* Audio narration */}
      <Audio src={staticFile("narracao.mp3")} />

      {/* === 4:5 SAFE ZONE CONTAINER: y = 285 to y = 1635 (height = 1350px) === */}
      <div
        style={{
          position: "absolute",
          top: 285,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Subtle golden progress bar at top of safe zone */}
        <div
          style={{
            width: 880,
            height: 5,
            borderRadius: 99,
            background: "rgba(255,255,255,0.12)",
            overflow: "hidden",
            marginTop: 4,
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              background: "linear-gradient(90deg, #D9A94E 0%, #FCE08B 100%)",
              borderRadius: 99,
            }}
          />
        </div>

        {/* Section Badge + Short Headline (y ≈ 302..455) */}
        <div
          style={{
            marginTop: 18,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            width: 960,
            minHeight: 145,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: cinzelFont,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 3.5,
              color: "#F5C965",
              padding: "6px 22px",
              borderRadius: 999,
              background: "rgba(245, 201, 101, 0.12)",
              border: "1.5px solid rgba(245, 201, 101, 0.45)",
            }}
          >
            {currentBeat.badge}
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              textAlign: "center",
              lineHeight: 1.15,
              color: "#FAF5E8",
              textShadow: "0 4px 18px rgba(0,0,0,0.65)",
              padding: "0 20px",
            }}
          >
            {renderHeadline(currentBeat.headline)}
          </div>
        </div>

        {/* Motion Explainer Stage (y ≈ 468..878) */}
        <div style={{ marginTop: 14 }}>
          <ExplainerVisuals
            type={currentBeat.visual}
            beatStartFrame={beatStartFrame}
            isFirstBeat={isFirstBeat}
          />
        </div>

        {/* Word-by-Word Animated Captions (y ≈ 904..1016) */}
        <div
          style={{
            marginTop: 26,
            height: 112,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Captions words={words} />
        </div>

        {/* Presenter Avatar anchored cleanly inside bottom of 4:5 safe zone (y ≈ 1032..1635) */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 585,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          {/* Soft golden halo behind presenter */}
          <div
            style={{
              position: "absolute",
              bottom: 30,
              width: 460,
              height: 460,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(244,201,103,0.18) 0%, rgba(244,201,103,0) 70%)",
            }}
          />
          <Img
            src={staticFile(currentBeat.pose)}
            style={{
              height: 565,
              width: "auto",
              objectFit: "contain",
              transformOrigin: "bottom center",
              transform: `translateY(${poseTranslateY}px) scale(${poseScale})`,
              filter: "drop-shadow(0 18px 30px rgba(0, 0, 0, 0.55))",
            }}
          />
          {/* Subtle golden horizon anchor bar at y = 1635 */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              width: 560,
              height: 4,
              borderRadius: 99,
              background:
                "linear-gradient(90deg, rgba(244,201,103,0) 0%, rgba(244,201,103,0.85) 50%, rgba(244,201,103,0) 100%)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
