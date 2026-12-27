import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

interface LuminousBgProps {
  src: string;
  beatLocalFrame: number;
  beatDurationFrames: number;
  transition: "none" | "zoom-in" | "zoom-out";
  beatId: number;
}

const PARTICLES_FAR = Array.from({ length: 18 }, (_, i) => ({
  x: ((i * 67 + 19) % 94) + 3,
  y: ((i * 43 + 11) % 92) + 4,
  size: 5 + (i % 4) * 3,
  speed: 0.35 + (i % 5) * 0.14,
  phase: i * 1.1,
}));

const PARTICLES_NEAR = Array.from({ length: 12 }, (_, i) => ({
  x: ((i * 83 + 27) % 90) + 5,
  y: ((i * 59 + 7) % 88) + 6,
  size: 11 + (i % 3) * 5,
  speed: 0.8 + (i % 4) * 0.25,
  phase: i * 1.7,
}));

export const LuminousBackground: React.FC<LuminousBgProps> = ({
  src,
  beatLocalFrame,
  beatDurationFrames,
  transition,
  beatId,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Continuous Ken Burns parallax motion
  const progress = Math.min(1, Math.max(0, beatLocalFrame / Math.max(1, beatDurationFrames)));
  const kenBurnsScale = beatId % 2 === 1
    ? interpolate(progress, [0, 1], [1.05, 1.15])
    : interpolate(progress, [0, 1], [1.14, 1.05]);
  const panX = beatId % 2 === 1
    ? interpolate(progress, [0, 1], [-18, 18])
    : interpolate(progress, [0, 1], [18, -18]);
  const panY = interpolate(progress, [0, 1], [12, -14]);

  // Dynamic Zoom In / Zoom Out camera punch on beat entry
  let entryScale = 1;
  if (transition === "zoom-in") {
    const sp = spring({ frame: beatLocalFrame, fps, config: { damping: 12, stiffness: 190, mass: 0.7 } });
    entryScale = interpolate(sp, [0, 1], [0.88, 1.0]);
  } else if (transition === "zoom-out") {
    const sp = spring({ frame: beatLocalFrame, fps, config: { damping: 13, stiffness: 185, mass: 0.7 } });
    entryScale = interpolate(sp, [0, 1], [1.22, 1.0]);
  }

  // Exit anticipation zoom in last 5 frames
  const exitFramesLeft = beatDurationFrames - beatLocalFrame;
  const exitBoost = exitFramesLeft < 5 && beatId < 15
    ? interpolate(exitFramesLeft, [0, 5], [beatId % 2 === 1 ? 1.07 : 0.95, 1.0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1.0;

  const totalScale = kenBurnsScale * entryScale * exitBoost;

  // Warm sunlight rays sweeping across
  const rayShift = Math.sin(frame * 0.032 + beatId) * 65;
  const rayOpacity = 0.24 + 0.09 * Math.sin(frame * 0.05 + beatId);

  // Subtle bright golden transition flash on entry
  const flashOpacity = transition !== "none"
    ? interpolate(beatLocalFrame, [0, 3, 10], [0.48, 0.22, 0], { extrapolateRight: "clamp" })
    : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#F6EFE2" }}>
      {/* Main Luminous Photographic/Illustrated Background with Parallax */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${panX}px, ${panY}px, 0) scale(${totalScale})`,
          transformOrigin: "center center",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* Soft luminous warm veil to harmonize brightness without darkening */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 250, 238, 0.14) 0%, rgba(255, 248, 230, 0.05) 45%, rgba(18, 44, 92, 0.28) 100%)",
        }}
      />

      {/* Moving Volumetric Golden Sunbeams */}
      <AbsoluteFill
        style={{
          opacity: rayOpacity,
          mixBlendMode: "screen",
          transform: `translateX(${rayShift}px)`,
          background:
            "linear-gradient(122deg, transparent 10%, rgba(255, 235, 165, 0.65) 26%, transparent 38%, rgba(255, 245, 200, 0.5) 58%, transparent 74%)",
        }}
      />

      {/* Far Depth Layer Golden Dust Motes */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {PARTICLES_FAR.map((p, i) => {
          const py = (p.y - (frame * p.speed * 0.18)) % 100;
          const adjY = py < 0 ? py + 100 : py;
          const px = p.x + Math.sin(frame * 0.03 + p.phase) * 1.8;
          const op = 0.45 + 0.4 * Math.sin(frame * 0.07 + p.phase);
          return (
            <div
              key={`far-${i}`}
              style={{
                position: "absolute",
                left: `${px}%`,
                top: `${adjY}%`,
                width: p.size,
                height: p.size,
                borderRadius: "50%",
                background: "radial-gradient(circle, #FFFDF0 0%, #FFD666 55%, rgba(255,214,102,0) 100%)",
                opacity: op,
                filter: "blur(0.5px)",
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Near Depth Layer Bokeh Golden Particles */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {PARTICLES_NEAR.map((p, i) => {
          const py = (p.y - (frame * p.speed * 0.25)) % 100;
          const adjY = py < 0 ? py + 100 : py;
          const px = p.x + Math.cos(frame * 0.025 + p.phase) * 3.0;
          const op = 0.35 + 0.35 * Math.sin(frame * 0.06 + p.phase);
          return (
            <div
              key={`near-${i}`}
              style={{
                position: "absolute",
                left: `${px}%`,
                top: `${adjY}%`,
                width: p.size,
                height: p.size,
                borderRadius: "50%",
                background: "radial-gradient(circle, #FFFFFF 0%, #FFE082 50%, rgba(255,224,130,0) 100%)",
                opacity: op,
                filter: "blur(2px)",
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Solar Transition Flash */}
      {flashOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            background: "radial-gradient(circle at 50% 45%, rgba(255, 248, 215, 0.95) 0%, rgba(255, 224, 130, 0.55) 65%, rgba(255,255,255,0) 100%)",
            opacity: flashOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
