import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="CodigoAkashicoES"
      component={Video}
      durationInFrames={1692}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
