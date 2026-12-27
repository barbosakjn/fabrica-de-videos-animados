import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadDisplay } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadBody } from "@remotion/google-fonts/Montserrat";
import beatsData from "./beats.json";
import { LuminousBackground } from "./Backgrounds";
import { ExplainerCard } from "./ExplainerCard";
import { Captions } from "./Captions";

const { fontFamily: fontDisplay } = loadDisplay("normal", { weights: ["700", "800"], subsets: ["latin"] });
const { fontFamily: fontBody } = loadBody("normal", { weights: ["500", "700", "800", "900"], subsets: ["latin"] });

interface Beat {
  id: number;
  start: number;
  end: number;
  bg: string;
  pose: string;
  transition: "none" | "zoom-in" | "zoom-out";
  badge: string;
  title: string;
  subtitle: string;
  explainerImg: string | null;
  stepIndex: number;
}

const BEATS = beatsData as Beat[];

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const beat = BEATS.find((b) => t >= b.start && t < b.end) || BEATS[BEATS.length - 1];
  const beatStartFrame = Math.round(beat.start * fps);
  const beatEndFrame = Math.round(beat.end * fps);
  const beatLocalFrame = Math.max(0, frame - beatStartFrame);
  const beatDurationFrames = Math.max(1, beatEndFrame - beatStartFrame);

  // Dynamic elastic entrance for presenter matching Zoom In / Zoom Out direction
  const poseSpring =
    beat.transition === "none"
      ? 1
      : spring({
          frame: beatLocalFrame,
          fps,
          config: { damping: 11, stiffness: 210, mass: 0.72 },
        });

  const poseScaleIn =
    beat.transition === "zoom-in"
      ? interpolate(poseSpring, [0, 1], [0.80, 1.0])
      : beat.transition === "zoom-out"
      ? interpolate(poseSpring, [0, 1], [1.16, 1.0])
      : 1.0;

  const poseSlideY =
    beat.transition === "none"
      ? 0
      : interpolate(poseSpring, [0, 1], [beat.transition === "zoom-in" ? 55 : -20, 0]);

  const poseOpacity =
    beat.transition === "none"
      ? 1
      : interpolate(poseSpring, [0, 0.3], [0.15, 1], { extrapolateRight: "clamp" });

  // Continuous lively micro-motion (gentle breathing + subtle sway)
  const breatheY = Math.sin(frame * 0.09) * 5;
  const swayDeg = Math.sin(frame * 0.065 + beat.id) * 1.1;

  // Alternate presenter horizontal alignment slightly for visual energy while staying centered-balanced
  const poseXOffset = beat.id % 2 === 1 ? 0 : 12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#F6EFE2", overflow: "hidden" }}>
      <Audio src={staticFile("narracao.mp3")} />

      {/* 1. Luminous Sunlit Cinematic Background with Parallax + Zoom In/Out */}
      <LuminousBackground
        src={beat.bg}
        beatLocalFrame={beatLocalFrame}
        beatDurationFrames={beatDurationFrames}
        transition={beat.transition}
        beatId={beat.id}
      />

      {/* 2. Top Explainer Card (safely inside y=285..1635) */}
      <ExplainerCard
        badge={beat.badge}
        title={beat.title}
        subtitle={beat.subtitle}
        explainerImg={beat.explainerImg}
        stepIndex={beat.stepIndex}
        beatLocalFrame={beatLocalFrame}
        transition={beat.transition}
        fontDisplay={fontDisplay}
        fontBody={fontBody}
      />

      {/* 3. High-Production Editorial Woman Presenter (waist-up, white outline, zero animals) */}
      <div
        style={{
          position: "absolute",
          top: 725,
          left: 0,
          right: 0,
          height: 830,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          pointerEvents: "none",
          zIndex: 18,
          opacity: poseOpacity,
          transform: `translate3d(${poseXOffset}px, ${poseSlideY + breatheY}px, 0) scale(${poseScaleIn}) rotate(${swayDeg}deg)`,
          transformOrigin: "bottom center",
        }}
      >
        {/* Subtle warm sunlight rim glow behind presenter */}
        <div
          style={{
            position: "absolute",
            bottom: 80,
            width: 560,
            height: 560,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255, 240, 185, 0.55) 0%, rgba(255, 224, 130, 0.16) 52%, rgba(255,224,130,0) 75%)",
            zIndex: 0,
          }}
        />
        <Img
          src={staticFile(beat.pose)}
          style={{
            height: 790,
            width: "auto",
            objectFit: "contain",
            zIndex: 1,
            filter: "drop-shadow(0 18px 34px rgba(12, 34, 78, 0.34))",
          }}
        />
      </div>

      {/* 4. Word-by-Word Animated Spanish Captions (inside 4:5 safe zone) */}
      <Captions fontFamily={fontBody} />
    </AbsoluteFill>
  );
};
