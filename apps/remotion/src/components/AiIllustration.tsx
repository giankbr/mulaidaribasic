import React from "react";
import { Img, staticFile } from "remotion";

type Props = {
  src: string;
  borderRadius?: number;
};

/** AI illustration fills the visual frame cleanly (landscape assets preferred). */
export const AiIllustration: React.FC<Props> = ({ src, borderRadius = 20 }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      borderRadius,
      overflow: "hidden",
      position: "relative",
      background: "#EFF6FF",
    }}
  >
    <Img
      src={staticFile(src)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "center",
      }}
    />
  </div>
);
