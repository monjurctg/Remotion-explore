import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";

const { fontFamily } = loadFont();

export const Subtitle: React.FC<{
  text: string;
  color: string;
}> = ({ text, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    fps,
    frame,
    config: {
      damping: 200,
    },
    durationInFrames: 60,
  });

  const translateY = interpolate(entrance, [0, 1], [100, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.8, 1]);

  return (
    <div
      className="p-10 rounded-[3rem] border border-white/20 shadow-2xl backdrop-blur-3xl bg-black/40 text-center max-w-[600px]"
      style={{
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        fontFamily,
      }}
    >
      <h2
        className="text-5xl font-black leading-tight drop-shadow-2xl"
        style={{ color: "white" }}
      >
        {text}
      </h2>
      <div
        className="mt-6 h-2 w-24 mx-auto rounded-full"
        style={{ backgroundColor: color }}
      />
    </div>
  );
};
