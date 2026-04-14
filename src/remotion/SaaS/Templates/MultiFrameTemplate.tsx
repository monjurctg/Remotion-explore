import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  Series,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";

const { fontFamily } = loadFont();

// Smart Text Scaling Logic
const getFontSize = (text: string, isTitle: boolean) => {
  const len = text.length;
  if (isTitle) {
    if (len > 30) return "5rem";
    if (len > 20) return "6rem";
    return "7rem";
  }
  // Subtitle/Body text
  if (len > 100) return "2.5rem";
  if (len > 60) return "3rem";
  return "4rem";
};

const Frame: React.FC<{
  title: string;
  subtitle: string;
  icon?: string;
  subPoints?: string[];
  backgroundImage?: string;
  bgOpacity?: number;
  animationStyle?: "fade" | "slide" | "zoom" | "bounce" | "none";
  primaryColor: string;
}> = ({
  title,
  subtitle,
  icon,
  subPoints = [],
  backgroundImage,
  bgOpacity = 0.3,
  animationStyle = "fade",
  primaryColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    fps,
    frame,
    config: { damping: 200 },
    durationInFrames: 30, // Faster for social media
  });

  // Dynamic animation logic
  const getTransform = () => {
    if (animationStyle === "slide") {
      return `translateX(${interpolate(entrance, [0, 1], [-500, 0])}px)`;
    }
    if (animationStyle === "zoom") {
      return `scale(${interpolate(entrance, [0, 1], [0.5, 1])})`;
    }
    if (animationStyle === "fade") {
      return `translateY(${interpolate(entrance, [0, 1], [40, 0])}px)`;
    }
    return "none";
  };

  return (
    <AbsoluteFill className="overflow-hidden">
      {/* Cinematic Background (User-defined Opacity) */}
      {backgroundImage && (
        <AbsoluteFill>
          <Img
            src={backgroundImage}
            crossOrigin="anonymous"
            className="w-full h-full object-cover"
            style={{
              opacity: bgOpacity,
              filter: "blur(8px) brightness(0.6)",
              transform:
                animationStyle === "zoom"
                  ? `scale(${interpolate(frame, [0, 200], [1.1, 1.3])})`
                  : `scale(${interpolate(frame, [0, 200], [1, 1.2])}) translateX(${interpolate(frame, [0, 200], [0, 10])}px)`,
            }}
          />
        </AbsoluteFill>
      )}

      <AbsoluteFill className="justify-center items-center px-16 py-20">
        <div
          className="text-center w-full max-w-[650px]"
          style={{
            fontFamily,
            opacity: entrance,
            transform: getTransform(),
          }}
        >
          {/* Iconic Header */}
          {icon && (
            <div
              className="text-[12rem] mb-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-bounce"
              style={{
                animationDuration: "3s",
                display: "inline-block",
              }}
            >
              {icon}
            </div>
          )}

          <h2
            className="font-black text-white mb-8 drop-shadow-2xl leading-[1.1]"
            style={{ fontSize: getFontSize(title, true) }}
          >
            {title}
          </h2>

          <div className="p-10 rounded-[3rem] bg-white/[0.03] border border-white/10 backdrop-blur-3xl shadow-2xl space-y-8">
            <p
              className="font-bold text-white/90 leading-tight"
              style={{ fontSize: getFontSize(subtitle, false) }}
            >
              {subtitle}
            </p>

            {/* Staggered Sub-points */}
            {subPoints.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-white/10">
                {subPoints.map((point, idx) => {
                  const pointEntrance = spring({
                    fps,
                    frame: frame - (60 + idx * 15),
                    config: { damping: 200 },
                  });
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-4 text-left"
                      style={{
                        opacity: pointEntrance,
                        transform: `translateX(${interpolate(pointEntrance, [0, 1], [-20, 0])}px)`,
                      }}
                    >
                      <span
                        className="text-4xl"
                        style={{ color: primaryColor }}
                      >
                        👉
                      </span>
                      <span className="text-3xl font-bold text-white/70">
                        {point}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div
              className="h-2 w-24 mx-auto rounded-full mt-6"
              style={{ backgroundColor: primaryColor }}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MultiFrameTemplate: React.FC<{
  frames: {
    title: string;
    subtitle: string;
    icon?: string;
    subPoints?: string[];
    backgroundImage?: string;
    bgOpacity?: number;
    animationStyle?: "fade" | "slide" | "zoom" | "bounce" | "none";
    duration?: number;
  }[];
  primaryColor: string;
}> = ({ frames, primaryColor }) => {
  const { fps } = useVideoConfig();

  if (!frames || frames.length === 0) {
    return <AbsoluteFill className="bg-black" />;
  }

  return (
    <AbsoluteFill className="bg-black">
      <Series>
        {frames.map((f, i) => {
          const durationInFrames = (f.duration || 5) * fps;
          return (
            <Series.Sequence key={i} durationInFrames={durationInFrames}>
              <Frame {...f} primaryColor={primaryColor} />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
