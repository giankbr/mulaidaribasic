import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont as loadBeVietnamPro } from "@remotion/google-fonts/BeVietnamPro";
import { MicroblogVisual } from "./MicroblogVisual";
import { BRAND } from "../lib/constants";
import type { MicroblogSlideProps } from "../lib/microblog";
import { bodyEyebrow, hookEyebrow, pickMicroblogVisual } from "../lib/microblog";
import { CtaPill, Headline, Subtitle } from "./microblog-ui";

const { fontFamily: headingFont } = loadBeVietnamPro("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadBeVietnamPro("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const ArchiveMark: React.FC<{ dark: boolean }> = ({ dark }) => {
  const color = dark ? BRAND.onDark : BRAND.primaryDeep;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span
        aria-hidden
        style={{
          width: 16,
          height: 16,
          display: "grid",
          placeItems: "center",
          border: `1.5px solid ${color}`,
        }}
      >
        <span style={{ width: 6, height: 6, background: color }} />
      </span>
      <span style={{ fontFamily: headingFont, fontSize: 17, fontWeight: 800, letterSpacing: "-0.035em" }}>
        mulaidaribasic
      </span>
    </div>
  );
};

const ContourLines: React.FC<{ dark: boolean; flip?: boolean }> = ({ dark, flip }) => (
  <svg
    aria-hidden
    viewBox="0 0 1080 520"
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 210,
      width: "100%",
      height: 520,
      opacity: dark ? 0.28 : 0.38,
      transform: flip ? "scaleX(-1)" : undefined,
    }}
  >
    <path
      d="M-40 248C120 150 208 312 376 228C537 148 621 92 790 160C920 212 992 168 1134 62"
      fill="none"
      stroke={dark ? BRAND.cyan : BRAND.primarySoft}
      strokeWidth="1.2"
    />
    <path
      d="M-38 306C106 214 216 352 370 280C540 202 640 154 804 208C944 254 1014 204 1120 126"
      fill="none"
      stroke={dark ? BRAND.cyan : BRAND.primarySoft}
      strokeWidth="1"
    />
  </svg>
);

const DetailCard: React.FC<{
  items: string[];
  mainDark: boolean;
  align: "left" | "right";
}> = ({ items, mainDark, align }) => {
  const cardDark = !mainDark;
  const ink = cardDark ? BRAND.onDark : BRAND.text;
  const muted = cardDark ? BRAND.onDarkMuted : BRAND.muted;
  const accent = cardDark ? BRAND.cyan : BRAND.primary;

  return (
    <div
      style={{
        position: "absolute",
        [align]: 56,
        bottom: 112,
        width: 430,
        minHeight: 228,
        padding: "28px 30px 30px",
        background: cardDark ? "rgba(0,61,52,0.96)" : "rgba(242,243,238,0.97)",
        border: `1px solid ${cardDark ? "rgba(147,216,202,0.42)" : "rgba(15,106,91,0.24)"}`,
        color: ink,
        zIndex: 5,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: 16,
          borderBottom: `1px solid ${cardDark ? "rgba(245,244,239,0.18)" : "rgba(7,59,53,0.14)"}`,
          color: muted,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
        }}
      >
        <span>Intinya</span>
        <span>Basic note</span>
      </div>

      <div style={{ marginTop: 19 }}>
        {items.map((item, index) => (
          <div
            key={item}
            style={{
              display: "grid",
              gridTemplateColumns: "22px 1fr",
              gap: 10,
              marginTop: index === 0 ? 0 : 13,
              fontSize: 18,
              fontWeight: 600,
              lineHeight: 1.42,
              color: ink,
            }}
          >
            <span style={{ color: accent }}>↗</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const MicroblogSlide: React.FC<MicroblogSlideProps> = ({
  variant,
  headline,
  subtitle,
  details,
  slideIndex,
  slideTotal,
  ctaLabel,
  pillar,
  visual,
  visualSeed,
  codeLines,
  assetPath,
}) => {
  const isHook = variant === "hook";
  const isCta = variant === "cta";
  const hasDetails = Boolean(details?.length);
  const seed = visualSeed ?? "mulaidaribasic";
  const resolvedVisual = pickMicroblogVisual(variant, slideIndex, seed, visual);
  const showVisual = resolvedVisual !== "none" || Boolean(assetPath);
  const dark = slideIndex % 2 === 0 || isCta;
  const tone = dark ? "dark" : "light";
  const background = dark ? BRAND.primaryDeep : BRAND.bg;
  const ink = dark ? BRAND.onDark : BRAND.text;
  const muted = dark ? BRAND.onDarkMuted : BRAND.muted;
  const accent = dark ? BRAND.cyan : BRAND.primary;
  const visualOnRight = isHook || slideIndex % 2 === 0;
  const slideNumber = String(slideIndex).padStart(2, "0");
  const slideCount = String(slideTotal).padStart(2, "0");
  const eyebrow = isHook
    ? hookEyebrow(pillar)
    : isCta
      ? "Rangkuman selesai"
      : bodyEyebrow(pillar, slideIndex);
  const headlineSize = isHook ? 72 : isCta ? 70 : headline.length > 54 ? 51 : 58;

  return (
    <AbsoluteFill
      style={
        {
          "--font-heading": headingFont,
          "--font-body": bodyFont,
          overflow: "hidden",
          background,
          color: ink,
          fontFamily: bodyFont,
          WebkitFontSmoothing: "antialiased",
        } as React.CSSProperties
      }
    >
      <ContourLines dark={dark} flip={!visualOnRight} />

      <div
        style={{
          position: "absolute",
          top: 42,
          left: 56,
          right: 56,
          height: 52,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          borderBottom: `1px solid ${dark ? "rgba(245,244,239,0.2)" : "rgba(7,59,53,0.16)"}`,
          color: ink,
          zIndex: 8,
        }}
      >
        <ArchiveMark dark={dark} />
        <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.16em" }}>
          {slideNumber}—{slideCount}
        </span>
      </div>

      {isCta ? (
        <div
          style={{
            position: "absolute",
            inset: "168px 56px 104px",
            display: "grid",
            placeItems: "center",
            border: "1px solid rgba(147,216,202,0.34)",
            zIndex: 4,
          }}
        >
          <div style={{ width: 820, textAlign: "center" }}>
            <div
              style={{
                marginBottom: 30,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: accent,
              }}
            >
              {eyebrow}
            </div>
            <Headline headline={headline} size={headlineSize} cover align="center" maxWidth={820} tone="dark" />
            {subtitle ? <Subtitle text={subtitle} align="center" size="md" tone="dark" /> : null}
            {ctaLabel ? (
              <div style={{ marginTop: 34 }}>
                <CtaPill label={ctaLabel} />
              </div>
            ) : null}
          </div>

          <div
            aria-hidden
            style={{
              position: "absolute",
              left: -1,
              top: -1,
              width: 92,
              height: 92,
              borderTop: `10px solid ${BRAND.cyan}`,
              borderLeft: `10px solid ${BRAND.cyan}`,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 28,
              bottom: 24,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: muted,
            }}
          >
            @mulaidaribasic
          </div>
        </div>
      ) : (
        <>
          <div style={{ position: "absolute", top: 148, left: 56, right: 56, zIndex: 7 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 13, marginBottom: 20 }}>
              <span style={{ width: 36, height: 2, background: accent }} />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.17em",
                  textTransform: "uppercase",
                  color: accent,
                }}
              >
                {eyebrow}
              </span>
            </div>

            <Headline headline={headline} size={headlineSize} cover={isHook} maxWidth={900} tone={tone} />
            {subtitle ? (
              <div style={{ maxWidth: 900 }}>
                <Subtitle text={subtitle} compact={hasDetails} size={isHook ? "md" : "sm"} dense={!isHook} tone={tone} />
              </div>
            ) : null}
          </div>

          {showVisual ? (
            <div
              style={{
                position: "absolute",
                top: isHook ? 486 : 508,
                bottom: 54,
                left: visualOnRight ? 286 : -112,
                right: visualOnRight ? -112 : 286,
                overflow: "hidden",
                background: BRAND.primaryDeep,
                clipPath: visualOnRight
                  ? "polygon(14% 10%, 48% 0, 100% 13%, 100% 100%, 0 100%, 0 27%)"
                  : "polygon(0 13%, 52% 0, 86% 10%, 100% 27%, 100% 100%, 0 100%)",
                zIndex: 2,
              }}
            >
              <MicroblogVisual
                slideIndex={slideIndex}
                variant={variant}
                visual={resolvedVisual}
                visualSeed={seed}
                codeLines={codeLines}
                assetPath={assetPath}
                emphasis="hero"
              />
            </div>
          ) : null}

          {hasDetails ? (
            <DetailCard items={details!} mainDark={dark} align={visualOnRight ? "left" : "right"} />
          ) : null}

          <div
            style={{
              position: "absolute",
              left: visualOnRight ? 56 : "auto",
              right: visualOnRight ? "auto" : 56,
              bottom: 48,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: dark ? BRAND.onDarkMuted : BRAND.muted,
              zIndex: 7,
            }}
          >
            Geser untuk lanjut ↗
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

export const defaultMicroblogSlideProps: MicroblogSlideProps = {
  variant: "hook",
  headline: "Git basic:|3 command|**wajib**",
  subtitle: "Belum perlu hafal puluhan command. Tiga ini sudah cukup buat mulai version control.",
  slideIndex: 1,
  slideTotal: 6,
};
