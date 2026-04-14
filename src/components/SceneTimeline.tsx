import { Plus, Trash2, Copy, GripVertical } from "lucide-react";
import { Reorder } from "framer-motion";
import { z } from "zod";
import { CompositionProps } from "../../types/constants";

interface SceneTimelineProps {
  frames: NonNullable<z.infer<typeof CompositionProps>["frames"]>;
  setFrames: (
    frames: NonNullable<z.infer<typeof CompositionProps>["frames"]>,
  ) => void;
  activeFrameIndex: number;
  setActiveFrameIndex: (index: number) => void;
  addFrame: () => void;
  removeFrame: (index: number) => void;
  duplicateFrame: (index: number) => void;
}

export const SceneTimeline: React.FC<SceneTimelineProps> = ({
  frames,
  setFrames,
  activeFrameIndex,
  setActiveFrameIndex,
  addFrame,
  removeFrame,
  duplicateFrame,
}) => {
  return (
    <div className="h-[140px] bg-[#08090a] border-t border-white/5 flex flex-col relative overflow-hidden">
      {/* Timecode Bar */}
      <div className="h-6 border-b border-white/5 flex items-center px-4 gap-20 select-none pointer-events-none">
        {[0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map((s) => (
          <span
            key={s}
            className="text-[7px] font-black text-white/10 uppercase tracking-widest min-w-[40px]"
          >
            00:{s < 10 ? `0${s}` : s}:00
          </span>
        ))}
      </div>

      {/* Main Timeline Strip (Draggable) */}
      <div className="flex-1 flex items-center px-6 gap-2 overflow-x-auto custom-scrollbar relative">
        <Reorder.Group
          axis="x"
          values={frames}
          onReorder={setFrames}
          className="flex items-center gap-2 py-4"
        >
          {frames.map((frame, i) => (
            <Reorder.Item
              key={frame.title + i}
              value={frame}
              className={`relative group flex-shrink-0 transition-shadow duration-300 ${
                activeFrameIndex === i ? "z-10" : "z-0"
              }`}
            >
              {/* Scene Card */}
              <div
                onClick={() => setActiveFrameIndex(i)}
                className={`w-[110px] aspect-video rounded-md border-2 overflow-hidden relative cursor-pointer transition-all duration-300 ${
                  activeFrameIndex === i
                    ? "border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)] scale-[1.02]"
                    : "border-white/5 hover:border-white/10 grayscale-[0.5] hover:grayscale-0"
                }`}
              >
                {frame.backgroundImage ? (
                  <img
                    src={frame.backgroundImage}
                    className="w-full h-full object-cover opacity-30"
                    alt=""
                  />
                ) : (
                  <div className="w-full h-full bg-white/[0.02]" />
                )}

                <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center select-none">
                  <span className="text-xl mb-0.5">{frame.icon || "📄"}</span>
                  <span className="text-[7px] font-black uppercase tracking-widest text-white/30 line-clamp-1">
                    {frame.title}
                  </span>
                </div>

                {/* Drag Handle Overlay */}
                <div className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <GripVertical size={10} className="text-white/20" />
                </div>

                {/* Quick Actions Panel */}
                <div className="absolute top-1 right-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      duplicateFrame(i);
                    }}
                    className="p-1 bg-black/60 rounded hover:bg-emerald-500 hover:text-black transition-all"
                  >
                    <Copy size={8} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFrame(i);
                    }}
                    className="p-1 bg-black/60 rounded hover:bg-red-500 hover:text-white transition-all"
                  >
                    <Trash2 size={8} />
                  </button>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-1 right-1 text-[7px] font-black text-white/30 px-1 bg-black/40 rounded">
                  {frame.duration || 5}s
                </div>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>

        {/* Add Clip Button */}
        <button
          onClick={addFrame}
          className="flex-shrink-0 w-8 h-[62px] bg-white/[0.02] border border-dashed border-white/5 rounded-md flex items-center justify-center hover:bg-emerald-500/10 hover:border-emerald-500/30 group transition-all"
        >
          <Plus
            size={14}
            className="text-white/10 group-hover:text-emerald-500"
          />
        </button>
      </div>

      {/* Visual Marker (Vertical Blue Line - CapCut Style) */}
      <div className="absolute top-0 bottom-0 left-[200px] w-px bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] z-40 pointer-events-none" />
    </div>
  );
};
