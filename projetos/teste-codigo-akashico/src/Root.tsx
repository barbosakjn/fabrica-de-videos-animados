import React from "react";
import { Composition } from "remotion";
import { CodigoAkashicoVideo } from "./Video";

// 24.3s at 30fps = 729 frames (audio is 23.904s + ~0.4s calm hold)
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="CodigoAkashico"
      component={CodigoAkashicoVideo}
      durationInFrames={729}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
