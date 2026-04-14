import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { CompositionProps } from "../../../types/constants";
import { Subtitle } from "./Subtitle";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";

const { fontFamily } = loadFont();

import { ListTemplate } from "./Templates/ListTemplate";
import { MultiFrameTemplate } from "./Templates/MultiFrameTemplate";

export const SaaSVideo: React.FC<z.infer<typeof CompositionProps>> = ({
  templateType,
  title,
  subtitle,
  backgroundImage,
  logoUrl,
  primaryColor,
  audioUrl,
  items = [],
  frames = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    fps,
    frame: frame - 20,
    config: { damping: 200 },
    durationInFrames: 60,
  });

  return (
    <AbsoluteFill className="bg-black">
      {/* Background Media (Only for Hero and List) */}
      {templateType !== "MultiFrame" && backgroundImage && (
        <AbsoluteFill>
          <Img
            src={backgroundImage}
            crossOrigin="anonymous"
            className="w-full h-full object-cover opacity-60 scale-110"
            style={{
              filter: "blur(4px) brightness(0.6)",
              transform: `scale(${interpolate(frame, [0, 450], [1, 1.1])})`,
            }}
          />
          <AbsoluteFill className="bg-gradient-to-b from-black/80 via-transparent to-black" />
        </AbsoluteFill>
      )}

      {/* Template Switcher */}
      {templateType === "Hero" && (
        <AbsoluteFill className="justify-center items-center px-12">
          <div
            className="mb-10 text-center"
            style={{
              fontFamily,
              opacity: spring({
                fps,
                frame: frame - 10,
                config: { damping: 200 },
              }),
              transform: `scale(${interpolate(spring({ fps, frame: frame - 10, config: { damping: 200 } }), [0, 1], [0.9, 1])})`,
            }}
          >
            <div
              className="px-6 py-2 rounded-full text-white text-xl font-black uppercase tracking-widest mb-6 inline-block"
              style={{
                border: `2px solid ${primaryColor}`,
                background: `${primaryColor}22`,
              }}
            >
              নতুন আপডেট
            </div>
            <h1 className="text-8xl font-black text-white leading-none drop-shadow-2xl">
              {title}
            </h1>
          </div>
          <Sequence from={40}>
            <Subtitle text={subtitle || ""} color={primaryColor} />
          </Sequence>
        </AbsoluteFill>
      )}

      {templateType === "List" && (
        <ListTemplate title={title} items={items} primaryColor={primaryColor} />
      )}

      {templateType === "MultiFrame" && (
        <MultiFrameTemplate frames={frames} primaryColor={primaryColor} />
      )}

      {/* Floating Logo (Always on top) */}
      {logoUrl && (
        <div
          className="absolute top-20 left-12"
          style={{
            opacity: interpolate(logoSpring, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(logoSpring, [0, 1], [-100, 0])}px)`,
          }}
        >
          <Img
            src={logoUrl}
            crossOrigin="anonymous"
            className="h-16 w-auto drop-shadow-2xl"
          />
        </div>
      )}

      {/* Background Audio */}
      {audioUrl && <Audio src={audioUrl} />}

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-4 w-full bg-white/5">
        <div
          className="h-full"
          style={{
            backgroundColor: primaryColor,
            width: `${(frame / 450) * 100}%`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
