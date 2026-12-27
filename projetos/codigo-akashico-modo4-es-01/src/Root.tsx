import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import scenes from "./scenes.json";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Modo4Documentario"
      component={Video}
      durationInFrames={scenes.durationInFrames}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
