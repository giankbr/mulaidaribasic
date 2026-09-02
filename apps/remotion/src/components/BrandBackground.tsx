import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../lib/constants";

export type EditorialTone = "light" | "dark";

/** Base paper shared by every composition. Individual slides add EditorialBackdrop. */
export const BrandBackground: React.FC = () => (
  <AbsoluteFill style={{ background: BRAND.bg, overflow: "hidden" }} />
);

export const EditorialBackdrop: React.FC<{
  tone?: EditorialTone;
  index?: number;
}> = ({ tone = "light", index = 0 }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame % 600, [0, 300, 600], [0, 10, 0]);
  const dark = tone === "dark";
  const flip = index % 2 === 0;

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: dark ? BRAND.primaryDeep : BRAND.bg,
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 610,
          height: 610,
          right: flip ? -175 : "auto",
          left: flip ? "auto" : -210,
          bottom: 150,
          borderRadius: "50%",
          border: `1px solid ${dark ? "rgba(147,216,202,0.38)" : "rgba(15,106,91,0.28)"}`,
          transform: `translateY(${drift}px)`,
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 290,
          height: 290,
          right: flip ? -40 : "auto",
          left: flip ? "auto" : -55,
          bottom: 310,
          borderRadius: "50%",
          background: dark ? "rgba(15,106,91,0.34)" : "rgba(147,216,202,0.24)",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          right: flip ? 0 : "auto",
          left: flip ? "auto" : 0,
          width: 18,
          height: "44%",
          background: dark ? BRAND.cyan : BRAND.primary,
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: 52,
          right: 52,
          top: 110,
          height: 1,
          background: dark ? "rgba(247,248,244,0.18)" : "rgba(7,31,58,0.16)",
        }}
      />
    </AbsoluteFill>
  );
};
