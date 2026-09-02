import React from "react";
import { AbsoluteFill } from "remotion";
import { BRAND, BRAND_HANDLE } from "../lib/constants";
import { EditorialBackdrop, type EditorialTone } from "./BrandBackground";
import { ReelSceneDecoration } from "./ReelSceneDecoration";
import { pickReelVisual } from "../lib/reel-visual";
import { useSceneTransition } from "../lib/reel-motion";

type TextSceneProps = {
  eyebrow?: string;
  headline: string;
  body?: string;
  step?: string;
  imageSrc?: string;
  durationInFrames: number;
  enterDelay?: number;
};

function bodySize(text: string) {
  if (text.length > 160) return 28;
  if (text.length > 120) return 30;
  return 32;
}

function headlineSize(text: string, isHook: boolean) {
  if (isHook) return text.length > 56 ? 62 : 72;
  return text.length > 64 ? 52 : text.length > 48 ? 57 : 63;
}

export const TextScene: React.FC<TextSceneProps> = ({
  eyebrow,
  headline,
  body,
  step,
  imageSrc,
  durationInFrames,
  enterDelay = 0,
}) => {
  const { opacity, y, scale } = useSceneTransition(durationInFrames, enterDelay);
  const isHook = !step;
  const index = step ? Number.parseInt(step, 10) || 0 : 0;
  const tone: EditorialTone = index === 2 ? "dark" : "light";
  const dark = tone === "dark";
  const ink = dark ? BRAND.onDark : BRAND.text;
  const muted = dark ? BRAND.onDarkMuted : BRAND.muted;
  const accent = dark ? BRAND.cyan : BRAND.primary;
  const visual = step ? pickReelVisual(headline, body) : "hook";

  return (
    <AbsoluteFill>
      <EditorialBackdrop tone={tone} index={index} />

      <div
        style={{
          position: "absolute",
          top: 48,
          left: 54,
          right: 54,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 3,
          color: ink,
        }}
      >
        <span style={{ fontFamily: "var(--font-heading)", fontSize: 23, fontWeight: 800, letterSpacing: "-0.025em" }}>
          {BRAND_HANDLE}
        </span>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 15, fontWeight: 700, letterSpacing: "0.12em" }}>
          {isHook ? "BASIC NOTES" : `${step} / 03`}
        </span>
      </div>

      <AbsoluteFill
        style={{
          padding: "164px 58px 188px",
          opacity,
          transform: `translateY(${y}px) scale(${scale})`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0 }}>
          <div style={{ position: "relative", zIndex: 2, flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 26 }}>
              <span style={{ width: 48, height: 2, background: accent }} />
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: accent,
                }}
              >
                {isHook ? eyebrow ?? "Mulai dari basic" : `Langkah ${step}`}
              </span>
            </div>

            <div
              style={{
                maxWidth: 900,
                fontFamily: "var(--font-heading)",
                fontSize: headlineSize(headline, isHook),
                fontWeight: 800,
                lineHeight: 1.02,
                letterSpacing: "-0.052em",
                color: ink,
              }}
            >
              {headline}
            </div>

            {body ? (
              <div
                style={{
                  marginTop: 28,
                  maxWidth: 910,
                  fontFamily: "var(--font-body)",
                  fontSize: isHook ? 31 : bodySize(body),
                  lineHeight: 1.48,
                  fontWeight: 500,
                  letterSpacing: "-0.018em",
                  color: muted,
                }}
              >
                {body}
              </div>
            ) : null}
          </div>

          <div style={{ position: "relative", flex: 1, minHeight: 650, marginTop: 34 }}>
            <div
              style={{
                position: "absolute",
                right: index % 2 === 0 ? -38 : 110,
                bottom: 8,
                width: 650,
                height: 650,
                borderRadius: "50%",
                overflow: "hidden",
                background: dark ? "#EAF2FF" : BRAND.primaryDeep,
              }}
            >
              <ReelSceneDecoration visual={visual} imageSrc={imageSrc} />
            </div>

            <div
              aria-hidden
              style={{
                position: "absolute",
                right: index % 2 === 0 ? 420 : 32,
                bottom: 70,
                width: 170,
                height: 170,
                border: `1px solid ${accent}`,
              }}
            />

            <div
              style={{
                position: "absolute",
                left: 0,
                bottom: 40,
                maxWidth: 285,
                fontFamily: "Georgia, serif",
                fontSize: 28,
                lineHeight: 1.22,
                fontStyle: "italic",
                color: ink,
              }}
            >
              pelan-pelan,
              <br />
              sampai paham.
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
