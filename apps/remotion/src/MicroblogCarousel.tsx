import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { MicroblogSlide } from "./components/MicroblogSlide";
import type { MicroblogSlideProps } from "./lib/microblog";

export type MicroblogCarouselProps = {
  slides: MicroblogSlideProps[];
  visualSeed?: string;
};

const SLIDE_DURATION = 60;

export const MicroblogCarousel: React.FC<MicroblogCarouselProps> = ({ slides, visualSeed }) => (
  <AbsoluteFill>
    {slides.map((slide, index) => (
      <Sequence key={slide.slideIndex} from={index * SLIDE_DURATION} durationInFrames={SLIDE_DURATION}>
        <MicroblogSlide {...slide} visualSeed={visualSeed ?? slide.visualSeed} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const defaultMicroblogCarouselProps: MicroblogCarouselProps = { slides: [] };
