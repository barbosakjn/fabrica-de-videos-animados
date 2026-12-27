import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

interface ExplainerCardProps {
  badge: string;
  title: string;
  subtitle: string;
  explainerImg: string | null;
  stepIndex: number; // 0 = no bar, -1 = all 3 highlighted, 1..3 = active step
  beatLocalFrame: number;
  transition: "none" | "zoom-in" | "zoom-out";
  fontDisplay: string;
  fontBody: string;
}

export const ExplainerCard: React.FC<ExplainerCardProps> = ({
  badge,
  title,
  subtitle,
  explainerImg,
  stepIndex,
  beatLocalFrame,
  transition,
  fontDisplay,
  fontBody,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Frame 0 must be already full and visible when transition === "none"
  const enterProgress =
    transition === "none"
      ? 1
      : spring({
          frame: beatLocalFrame,
          fps,
          config: { damping: 11, stiffness: 215, mass: 0.72 },
        });

  const startScale = transition === "zoom-in" ? 0.76 : transition === "zoom-out" ? 1.18 : 1;
  const scale = interpolate(enterProgress, [0, 1], [startScale, 1]);
  const translateY = transition === "none" ? 0 : interpolate(enterProgress, [0, 1], [transition === "zoom-in" ? 36 : -28, 0]);
  const opacity = transition === "none" ? 1 : interpolate(enterProgress, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });

  // Continuous gentle floating micro-motion
  const floatY = Math.sin(frame * 0.08) * 5;
  const imgFloatY = Math.sin(frame * 0.095 + 0.8) * 8;
  const imgScale = 1 + Math.sin(frame * 0.085) * 0.03;

  // Animated metallic gold sheen sweeping across card
  const sheenX = interpolate((beatLocalFrame * 14) % 1500, [0, 1500], [-300, 1200]);

  const hasImage = Boolean(explainerImg);

  return (
    <div
      style={{
        position: "absolute",
        top: 305, // Safely inside 4:5 safe zone (y=285..1635)
        left: 64,
        right: 64,
        opacity,
        transform: `translate3d(0, ${translateY + floatY}px, 0) scale(${scale})`,
        transformOrigin: "center center",
      }}
    >
      {/* Royal Sapphire Luminous Glass Card with Gold Border */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 34,
          padding: hasImage ? "28px 34px 28px 34px" : "34px 38px 36px 38px",
          background:
            "linear-gradient(145deg, rgba(16, 48, 108, 0.90) 0%, rgba(25, 67, 138, 0.86) 55%, rgba(14, 41, 94, 0.92) 100%)",
          border: "3px solid rgba(247, 207, 102, 0.92)",
          boxShadow:
            "0 22px 55px rgba(13, 35, 78, 0.34), 0 0 0 1px rgba(255, 244, 206, 0.35) inset, 0 0 38px rgba(247, 207, 102, 0.28)",
          backdropFilter: "blur(14px)",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        {/* Animated Gold Light Sheen */}
        <div
          style={{
            position: "absolute",
            top: -40,
            left: sheenX,
            width: 160,
            height: 460,
            transform: "rotate(22deg)",
            background: "linear-gradient(90deg, transparent, rgba(255, 238, 178, 0.16), transparent)",
            pointerEvents: "none",
          }}
        />

        {/* Left Text Column */}
        <div style={{ flex: 1, minWidth: 0, zIndex: 2 }}>
          {/* Gold Pill Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 20px",
              borderRadius: 999,
              background: "linear-gradient(90deg, #F6C851 0%, #FFE28A 100%)",
              color: "#102C63",
              fontFamily: fontBody,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.10em",
              marginBottom: 16,
              boxShadow: "0 4px 16px rgba(246, 200, 81, 0.45)",
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: "#102C63",
                display: "inline-block",
              }}
            />
            {badge}
          </div>

          {/* Main Title */}
          <div
            style={{
              fontFamily: fontDisplay,
              fontSize: hasImage ? 48 : 54,
              fontWeight: 800,
              lineHeight: 1.12,
              color: "#FFFDF7",
              textShadow: "0 3px 14px rgba(8, 22, 52, 0.45)",
              marginBottom: 10,
            }}
          >
            {title}
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontFamily: fontBody,
              fontSize: 28,
              fontWeight: 500,
              lineHeight: 1.3,
              color: "#DCEBFF",
            }}
          >
            {subtitle}
          </div>

          {/* Optional 3-Step Modern Progress Indicator */}
          {stepIndex !== 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 20 }}>
              {[1, 2, 3].map((n) => {
                const active = stepIndex === -1 || n <= stepIndex;
                const isCurrent = n === stepIndex;
                return (
                  <div
                    key={n}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        width: isCurrent ? 44 : 36,
                        height: isCurrent ? 44 : 36,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: fontBody,
                        fontWeight: 800,
                        fontSize: isCurrent ? 22 : 19,
                        background: active
                          ? "linear-gradient(135deg, #FFD86B 0%, #F0B429 100%)"
                          : "rgba(255, 255, 255, 0.14)",
                        color: active ? "#102C63" : "rgba(255,255,255,0.65)",
                        border: isCurrent ? "3px solid #FFFDF7" : "1px solid rgba(255,220,120,0.45)",
                        boxShadow: isCurrent ? "0 0 18px rgba(255, 216, 107, 0.75)" : "none",
                      }}
                    >
                      0{n}
                    </div>
                    {n < 3 && (
                      <div
                        style={{
                          width: 34,
                          height: 4,
                          borderRadius: 4,
                          background:
                            stepIndex === -1 || n < stepIndex
                              ? "#FFD86B"
                              : "rgba(255, 255, 255, 0.22)",
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right High-Production Explainer Illustration */}
        {explainerImg && (
          <div
            style={{
              position: "relative",
              width: 245,
              height: 245,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            {/* Radiant Golden Halo behind illustration */}
            <div
              style={{
                position: "absolute",
                width: 230,
                height: 230,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(255, 232, 150, 0.55) 0%, rgba(255, 208, 92, 0.18) 52%, rgba(255,208,92,0) 75%)",
                transform: `scale(${1 + Math.sin(frame * 0.1) * 0.08})`,
              }}
            />
            <Img
              src={staticFile(explainerImg)}
              style={{
                maxWidth: 235,
                maxHeight: 235,
                objectFit: "contain",
                transform: `translateY(${imgFloatY}px) scale(${imgScale})`,
                filter: "drop-shadow(0 12px 22px rgba(8, 20, 48, 0.45))",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
