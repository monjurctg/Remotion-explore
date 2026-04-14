import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";

const { fontFamily } = loadFont();

export const ListTemplate: React.FC<{
  title: string;
  items: string[];
  primaryColor: string;
}> = ({ title, items, primaryColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill className="justify-start items-center px-12 pt-28">
      {/* Header */}
      <div
        className="mb-16 text-center w-full"
        style={{
          fontFamily,
          opacity: spring({ fps, frame: frame - 10, config: { damping: 200 } }),
          transform: `translateY(${interpolate(spring({ fps, frame: frame - 10, config: { damping: 200 } }), [0, 1], [-50, 0])}px)`,
        }}
      >
        <h1 className="text-6xl font-black text-white leading-tight drop-shadow-2xl">
          {title}
        </h1>
        <div
          className="mt-6 h-2 w-32 mx-auto rounded-full"
          style={{ backgroundColor: primaryColor }}
        />
      </div>

      {/* Staggered List */}
      <div className="w-full space-y-6">
        {items.map((item, index) => {
          const delay = 40 + index * 15;
          const entrance = spring({
            fps,
            frame: frame - delay,
            config: { damping: 200 },
          });

          return (
            <div
              key={index}
              className="flex items-center gap-6 p-6 rounded-3xl bg-white/[0.05] border border-white/10 backdrop-blur-xl"
              style={{
                opacity: entrance,
                transform: `translateX(${interpolate(entrance, [0, 1], [-50, 0])}px)`,
                fontFamily,
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-2xl text-white shrink-0"
                style={{ backgroundColor: primaryColor }}
              >
                {index + 1}
              </div>
              <div className="text-3xl font-bold text-white leading-tight">
                {item}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
