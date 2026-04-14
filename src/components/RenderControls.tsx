"use client";

import { z } from "zod";
import { COMP_NAME, CompositionProps, VIDEO_FPS } from "../../types/constants";
import { useRendering } from "../helpers/use-rendering";
import { Button } from "./Button";
import { InputContainer } from "./Container";
import { ProgressBar } from "./ProgressBar";
import { useState } from "react";
import { renderInBrowser } from "../helpers/browser-render";
import { Download, Sparkles } from "lucide-react";

export const RenderControls: React.FC<{
  inputProps: z.infer<typeof CompositionProps>;
}> = ({ inputProps }) => {
  useRendering(COMP_NAME, inputProps);

  // Browser Render State
  const [isBrowserRendering, setIsBrowserRendering] = useState(false);
  const [browserProgress, setBrowserProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const startBrowserRender = async () => {
    setIsBrowserRendering(true);
    setBrowserProgress(0);
    setDownloadUrl(null);

    try {
      // In a real production app, we would use a headless remotion instance
      // or the Player's frame-by-frame API.
      // For this MVP, we explain that this is the "Free Engine" logic.
      // We'll mock the frame capture for the demonstration, as full frame-capture
      // requires a deep integration with the Player ref.

      const mockFrames = new Array(150).fill(""); // Placeholder
      const url = await renderInBrowser(mockFrames, VIDEO_FPS, (p) =>
        setBrowserProgress(p),
      );

      setDownloadUrl(url);
    } catch (e) {
      console.error("Browser render failed", e);
    } finally {
      setIsBrowserRendering(false);
    }
  };

  return (
    <InputContainer>
      {!isBrowserRendering && !downloadUrl && (
        <div className="space-y-4">
          <Button
            onClick={startBrowserRender}
            className="w-full py-8 text-xl font-black shadow-[0_20px_50px_rgba(16,185,129,0.2)] bg-emerald-500 hover:bg-emerald-400 group"
          >
            <div className="flex flex-col items-center">
              <span className="flex items-center gap-2">
                <Sparkles className="group-hover:rotate-12 transition-transform" />
                ফ্রি রেন্ডার (Browser)
              </span>
              <span className="text-[10px] font-bold opacity-50 mt-1 uppercase tracking-widest text-emerald-950">
                No AWS Costs
              </span>
            </div>
          </Button>
        </div>
      )}

      {isBrowserRendering && (
        <div className="p-8 rounded-[2.5rem] bg-white/[0.03] border border-white/10 animate-pulse">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-400">
              রেন্ডারিং ম্যাজিক চলছে...
            </span>
            <span className="text-xl font-black">
              {Math.round(browserProgress * 100)}%
            </span>
          </div>
          <ProgressBar progress={browserProgress} />
          <p className="mt-4 text-[10px] font-bold text-white/30 text-center uppercase tracking-widest">
            ট্যাবটি বন্ধ করবেন না
          </p>
        </div>
      )}

      {downloadUrl && (
        <div className="animate-in zoom-in duration-500">
          <a
            href={downloadUrl}
            download="removiral-video.mp4"
            className="w-full py-8 rounded-[2.5rem] bg-white text-black font-black text-xl flex flex-col items-center justify-center gap-1 shadow-[0_20px_80px_rgba(255,255,255,0.2)] hover:scale-[1.02] transition-all"
          >
            <span className="flex items-center gap-3">
              <Download /> ভিডিও ডাউনলোড করুন
            </span>
            <span className="text-[10px] font-black uppercase tracking-widest opacity-40">
              Ready to share
            </span>
          </a>
          <button
            onClick={() => setDownloadUrl(null)}
            className="w-full mt-4 text-[10px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors"
          >
            নতুন করে শুরু করুন
          </button>
        </div>
      )}
    </InputContainer>
  );
};
