"use client";

import { Player } from "@remotion/player";
import type { NextPage } from "next";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import {
  CompositionProps,
  defaultMyCompProps,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "../../../types/constants";
import { RenderControls } from "../../components/RenderControls";
import { SaaSVideo } from "../../remotion/SaaS/Main";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";
import { TabType, StudioSidebar } from "../../components/StudioSidebar";
import { SceneTimeline } from "../../components/SceneTimeline";
import { useRef } from "react";
import { Clock, Sparkles, Shield, Search, Music, Upload } from "lucide-react";

const { fontFamily } = loadFont();

const Editor: NextPage = () => {
  // UI State
  const [activeTab, setActiveTab] = useState<TabType>("media");
  const [activeFrameIndex, setActiveFrameIndex] = useState<number>(0);
  const [isInitialized, setIsInitialized] = useState(false);
  const playerRef = useRef<Player | null>(null);

  // Content State
  const [templateType, setTemplateType] =
    useState<z.infer<typeof CompositionProps>["templateType"]>("MultiFrame");
  const [title, setTitle] = useState<string>(defaultMyCompProps.title);
  const [subtitle, setSubtitle] = useState<string>(
    defaultMyCompProps.subtitle || "",
  );
  const [bgImage, setBgImage] = useState<string>(
    defaultMyCompProps.backgroundImage || "",
  );
  const [primaryColor, setPrimaryColor] = useState<string>(
    defaultMyCompProps.primaryColor,
  );
  const [items, setItems] = useState<string[]>(defaultMyCompProps.items || []);
  const [frames, setFrames] = useState<
    NonNullable<z.infer<typeof CompositionProps>["frames"]>
  >(defaultMyCompProps.frames || []);
  const [audioUrl, setAudioUrl] = useState<string>(
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  );
  const [globalDuration, setGlobalDuration] = useState<30 | 45 | 60>(30);

  // Auto-Save / Load from LocalStorage
  useEffect(() => {
    // Immediate safety initialization
    const timer = setTimeout(() => setIsInitialized(true), 1500);

    const saved =
      typeof window !== "undefined"
        ? localStorage.getItem("removiral_last_edit")
        : null;
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.frames && parsed.frames.length > 0) {
          setTitle(parsed.title || defaultMyCompProps.title);
          setSubtitle(parsed.subtitle || "");
          setBgImage(parsed.bgImage || "");
          setPrimaryColor(
            parsed.primaryColor || defaultMyCompProps.primaryColor,
          );
          setItems(parsed.items || []);
          setFrames(parsed.frames);
          setTemplateType(parsed.templateType || "MultiFrame");
          setGlobalDuration(parsed.globalDuration || 30);
        }
      } catch (e) {
        console.error("Failed to load auto-save", e);
      }
    }

    setIsInitialized(true);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      const state = {
        title,
        subtitle,
        bgImage,
        primaryColor,
        items,
        frames,
        templateType,
        globalDuration,
      };
      localStorage.setItem("removiral_last_edit", JSON.stringify(state));
    }
  }, [
    title,
    subtitle,
    bgImage,
    primaryColor,
    items,
    frames,
    templateType,
    globalDuration,
    isInitialized,
  ]);

  const inputProps: z.infer<typeof CompositionProps> = useMemo(() => {
    return {
      templateType,
      title,
      subtitle,
      backgroundImage: bgImage,
      primaryColor,
      audioUrl,
      logoUrl: defaultMyCompProps.logoUrl,
      items,
      frames,
    };
  }, [templateType, title, subtitle, bgImage, primaryColor, items, frames]);

  const calculatedTotalFrames = useMemo(() => {
    if (templateType === "MultiFrame") {
      return frames.reduce((acc, f) => acc + (f.duration || 5), 0) * VIDEO_FPS;
    }
    return 450; // Default for others
  }, [frames, templateType]);

  // Sync player when frame changes
  useEffect(() => {
    if (playerRef.current && isInitialized) {
      // Calculate the start frame for this scene
      let startFrame = 0;
      for (let i = 0; i < activeFrameIndex; i++) {
        startFrame += (frames[i].duration || 5) * VIDEO_FPS;
      }
      playerRef.current.seekTo(startFrame);
    }
  }, [activeFrameIndex, isInitialized, frames]);

  // Handlers
  const updateFrame = (index: number, key: string, val: string | number) => {
    const newFrames = [...frames];
    newFrames[index] = { ...newFrames[index], [key]: val };
    setFrames(newFrames);
  };

  const addFrame = () => {
    const newFrame = {
      title: "নতুন স্লাইড",
      subtitle: "বিস্তারিত তথ্য...",
      icon: "✨",
      subPoints: [],
      duration: 5,
      backgroundImage: bgImage,
      bgOpacity: 0.3,
      animationStyle: "fade",
    };
    setFrames([...frames, newFrame]);
    setActiveFrameIndex(frames.length);
    setActiveTab("media");
  };

  const removeFrame = (index: number) => {
    const newFrames = frames.filter((_, i) => i !== index);
    setFrames(newFrames);
    if (activeFrameIndex >= newFrames.length) {
      setActiveFrameIndex(Math.max(0, newFrames.length - 1));
    }
  };

  const addSubPoint = (frameIdx: number) => {
    const newFrames = [...frames];
    newFrames[frameIdx].subPoints = [
      ...(newFrames[frameIdx].subPoints || []),
      "নতুন তথ্য",
    ];
    setFrames(newFrames);
  };

  const updateSubPoint = (frameIdx: number, pointIdx: number, val: string) => {
    const newFrames = [...frames];
    newFrames[frameIdx].subPoints[pointIdx] = val;
    setFrames(newFrames);
  };

  const removeSubPoint = (frameIdx: number, pointIdx: number) => {
    const newFrames = [...frames];
    newFrames[frameIdx].subPoints = (
      newFrames[frameIdx].subPoints || []
    ).filter((_, i) => i !== pointIdx);
    setFrames(newFrames);
  };

  const duplicateFrame = (index: number) => {
    const frameToCopy = { ...frames[index] };
    const newFrames = [...frames];
    newFrames.splice(index + 1, 0, frameToCopy);
    setFrames(newFrames);
    setActiveFrameIndex(index + 1);
  };

  if (!isInitialized)
    return (
      <div className="min-h-screen bg-[#08090a] flex items-center justify-center text-emerald-500 font-black tracking-widest animate-pulse uppercase">
        Studio Loading...
      </div>
    );

  const currentFrame = frames[activeFrameIndex];

  return (
    <div
      className="bg-[#08090a] min-h-screen text-slate-100 flex flex-col overflow-hidden h-screen"
      style={{ fontFamily }}
    >
      {/* --- TOP ROW: Asset Library | Player | Property Inspector --- */}
      <div className="flex-1 flex overflow-hidden border-b border-white/5">
        {/* 1. Left Section: Asset Library (Multi-Tab) */}
        <div className="flex shrink-0">
          <StudioSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

          {/* Dynamic Asset Panel */}
          <div className="w-[280px] bg-[#0c0d12]/50 border-r border-white/5 flex flex-col animate-in slide-in-from-left duration-300">
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                {activeTab === "media"
                  ? "মিডিয়া লাইব্রেরি"
                  : activeTab === "text"
                    ? "টাইপোগ্রাফি"
                    : activeTab === "audio"
                      ? "অডিও হাব"
                      : activeTab === "style"
                        ? "গ্লোবাল স্টাইল"
                        : "সেটিংস"}
              </h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
              {/* Media Search / Grid */}
              {activeTab === "media" && (
                <div className="space-y-4">
                  <div className="relative group">
                    <Search
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-emerald-500 transition-colors"
                      size={14}
                    />
                    <input
                      className="w-full bg-white/[0.03] border border-white/10 p-2.5 pl-9 rounded-lg text-[10px] outline-none focus:border-emerald-500/50"
                      placeholder="স্টক ইমেজ খুঁজুন..."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div
                        key={i}
                        className="aspect-square bg-white/5 rounded-lg border border-white/5 hover:border-emerald-500/50 cursor-pointer overflow-hidden transition-all group"
                      >
                        <img
                          src={`https://picsum.photos/seed/${i + 20}/200`}
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                          alt=""
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Audio Library */}
              {activeTab === "audio" && (
                <div className="space-y-2">
                  {[
                    {
                      name: "Corporate Motivation",
                      dur: "2:30",
                      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
                    },
                    {
                      name: "Tech Minimal",
                      dur: "1:45",
                      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
                    },
                    {
                      name: "Business Growth",
                      dur: "3:15",
                      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
                    },
                  ].map((track, i) => (
                    <button
                      key={i}
                      onClick={() => setAudioUrl(track.url)}
                      className={`w-full p-3 rounded-lg border flex items-center justify-between transition-all ${
                        audioUrl === track.url
                          ? "bg-emerald-500 border-emerald-500 text-black"
                          : "bg-white/[0.02] border-white/5 text-white/40 hover:bg-white/5"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Music
                          size={12}
                          className={
                            audioUrl === track.url
                              ? "text-black"
                              : "text-emerald-500"
                          }
                        />
                        <span className="text-[10px] font-black truncate max-w-[120px]">
                          {track.name}
                        </span>
                      </div>
                      <span className="text-[9px] font-bold opacity-40">
                        {track.dur}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Style Tab: Global Branding */}
              {activeTab === "style" && (
                <div className="space-y-6">
                  <div>
                    <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-3 block">
                      ব্র্যান্ড কালার
                    </label>
                    <div className="flex items-center gap-4 bg-white/[0.03] p-3 rounded-xl border border-white/10">
                      <input
                        type="color"
                        className="w-10 h-10 bg-transparent border-none outline-none cursor-pointer rounded overflow-hidden"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                      />
                      <span className="font-mono text-sm font-black text-white/40 uppercase">
                        {primaryColor}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-3 block">
                      ব্যাকগ্রাউন্ড ইমেজ URL
                    </label>
                    <input
                      className="w-full bg-white/[0.03] border border-white/10 p-3 rounded-lg text-xs outline-none focus:border-emerald-500/50"
                      value={bgImage}
                      onChange={(e) => setBgImage(e.target.value)}
                      placeholder="https://..."
                    />
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-3 block">
                      লোগো আপলোড
                    </label>
                    <div className="aspect-video bg-white/[0.02] border border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-emerald-500/5 hover:border-emerald-500/30 transition-all cursor-pointer">
                      <Upload size={18} className="text-white/10" />
                      <span className="text-[9px] font-black text-white/20">
                        এখানে লোগো ড্র্যাগ করুন
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Text Presets Tab */}
              {activeTab === "text" && (
                <div className="space-y-4">
                  {[
                    {
                      name: "স্মার্ট হেডিং",
                      style: "font-black text-2xl uppercase",
                    },
                    {
                      name: "ডিটেইল সাবটাইটেল",
                      style: "font-bold text-sm text-slate-400",
                    },
                    {
                      name: "বুলেট পয়েন্ট",
                      style: "font-medium text-[11px] list-disc",
                    },
                  ].map((preset, i) => (
                    <button
                      key={i}
                      className="w-full p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:border-emerald-500/30 hover:bg-white/[0.04] transition-all text-left group"
                    >
                      <p
                        className={`text-white/60 group-hover:text-emerald-400 transition-colors ${preset.style}`}
                      >
                        {preset.name}
                      </p>
                      <span className="text-[8px] font-black uppercase tracking-widest text-white/10 mt-2 block">
                        অ্যাড করতে ক্লিক করুন
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === "settings" && (
                <div className="space-y-6">
                  <div>
                    <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-4 block">
                      ভিডিও রেজোলিউশন
                    </label>
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center justify-between">
                      <span className="text-[11px] font-black text-emerald-400">
                        9:16 (সোশ্যাল মিডিয়া)
                      </span>
                      <span className="text-[9px] font-bold text-white/30">
                        720 x 1280
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-4 block">
                      ভিডিওর দৈর্ঘ্য (সেকেন্ড)
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[30, 45, 60].map((s) => (
                        <button
                          key={s}
                          onClick={() => setGlobalDuration(s as 30 | 45 | 60)}
                          className={`p-2 rounded-lg border text-[11px] font-black transition-all ${
                            globalDuration === s
                              ? "bg-emerald-500 border-emerald-500 text-black"
                              : "bg-white/[0.02] border-white/5 text-white/20 hover:border-white/20"
                          }`}
                        >
                          {s}s
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Export Tab */}
              {activeTab === "export" && (
                <div className="space-y-6">
                  <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-xl space-y-4">
                    <div className="flex items-center gap-3 text-emerald-400">
                      <Sparkles size={20} />
                      <h3 className="text-sm font-black">সবকিছু প্রস্তুত?</h3>
                    </div>
                    <p className="text-[10px] font-bold text-white/40 leading-relaxed">
                      আমরা আপনার ব্রাউজারে সম্পূর্ণ ফ্রিতে ভিডিওটি রেন্ডার করব।
                      এটি কয়েক সেকেন্ড সময় নিতে পারে।
                    </p>
                    <div className="pt-2">
                      <RenderControls inputProps={inputProps} />
                    </div>
                  </div>

                  <div className="bg-blue-500/10 border border-blue-500/20 p-5 rounded-xl space-y-4 opacity-50">
                    <div className="flex items-center gap-3 text-blue-400">
                      <Shield size={20} />
                      <h3 className="text-sm font-black">
                        ক্লাউড রেন্ডার (AWS)
                      </h3>
                    </div>
                    <p className="text-[10px] font-bold text-white/20">
                      প্রফেশনাল কাজের জন্য আমাদের ক্লাউড রেন্ডারিং ফিচারটি
                      শীঘ্রই আসছে।
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 2. Middle Section: Cinematic Player Preview */}
        <div className="flex-1 bg-black/60 flex flex-col items-center justify-center p-8 relative overflow-hidden group">
          {/* Cinematic Overlay Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />

          <div className="relative w-full max-w-[360px] aspect-[9/16] bg-black rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.9)] border-[10px] border-[#1a1b21] overflow-hidden">
            <Player
              ref={playerRef}
              component={SaaSVideo}
              inputProps={inputProps}
              durationInFrames={calculatedTotalFrames}
              fps={VIDEO_FPS}
              compositionHeight={VIDEO_HEIGHT}
              compositionWidth={VIDEO_WIDTH}
              style={{ width: "100%", height: "100%" }}
              controls
              autoPlay
              loop
            />
          </div>

          {/* Viewport Info */}
          <div className="mt-6 flex items-center gap-6 text-[10px] font-bold text-white/30 uppercase tracking-widest">
            <span className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Live
              Preview
            </span>
            <span>720 x 1280 (9:16)</span>
            <span>30 FPS</span>
          </div>
        </div>

        {/* 3. Right Section: Property Inspector (Detailed) */}
        <div className="w-[300px] border-l border-white/5 bg-[#0e0f14] flex flex-col">
          <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
              {activeTab === "media"
                ? "মিডিয়া এডিটর"
                : activeTab === "text"
                  ? "টেক্সট এডিটর"
                  : "সিস্টেম ইন্সপেক্টর"}
            </h3>
            <span className="text-[9px] font-bold text-white/20">
              Slide #{activeFrameIndex + 1}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-5 custom-scrollbar space-y-6">
            {currentFrame && (
              <div className="animate-in fade-in slide-in-from-right duration-500">
                <div className="space-y-5">
                  <div>
                    <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-2 block">
                      স্লাইড কন্টেন্ট
                    </label>
                    <input
                      className="w-full bg-white/[0.03] border border-white/10 p-3 rounded-lg outline-none focus:border-emerald-500/50 transition-all font-bold text-sm"
                      value={currentFrame.title}
                      onChange={(e) =>
                        updateFrame(activeFrameIndex, "title", e.target.value)
                      }
                      placeholder="টাইটেল..."
                    />
                  </div>

                  <textarea
                    className="w-full bg-white/[0.03] border border-white/10 p-3 rounded-lg outline-none focus:border-emerald-500/50 transition-all font-bold text-xs h-24 resize-none"
                    value={currentFrame.subtitle}
                    onChange={(e) =>
                      updateFrame(activeFrameIndex, "subtitle", e.target.value)
                    }
                    placeholder="উপশিরোনাম..."
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-2 block">
                        ইমোজি
                      </label>
                      <input
                        className="w-full bg-white/[0.03] border border-white/10 p-3 rounded-lg outline-none text-center text-xl"
                        value={currentFrame.icon}
                        onChange={(e) =>
                          updateFrame(activeFrameIndex, "icon", e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-2 block">
                        সময়
                      </label>
                      <div className="flex items-center bg-white/[0.03] border border-white/10 p-3 rounded-lg">
                        <Clock size={12} className="text-white/20 mr-2" />
                        <input
                          type="number"
                          className="w-full bg-transparent outline-none font-black text-xs"
                          value={currentFrame.duration}
                          onChange={(e) =>
                            updateFrame(
                              activeFrameIndex,
                              "duration",
                              parseFloat(e.target.value),
                            )
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 space-y-4">
                    <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-1 block">
                      ভিজ্যুয়াল সেটিংস (সোশ্যাল স্পেশাল)
                    </label>

                    <div className="space-y-3 p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-bold text-white/40">
                            ব্যাকগ্রাউন্ড ওপাটিসি
                          </span>
                          <span className="text-[10px] font-black text-emerald-400">
                            {Math.round((currentFrame.bgOpacity || 0.3) * 100)}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.05"
                          className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          value={currentFrame.bgOpacity || 0.3}
                          onChange={(e) =>
                            updateFrame(
                              activeFrameIndex,
                              "bgOpacity",
                              parseFloat(e.target.value),
                            )
                          }
                        />
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-white/40 mb-2 block">
                          এনিমেশন স্টাইল
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          {["fade", "zoom", "slide", "none"].map((style) => (
                            <button
                              key={style}
                              onClick={() =>
                                updateFrame(
                                  activeFrameIndex,
                                  "animationStyle",
                                  style,
                                )
                              }
                              className={`py-2 rounded-md text-[9px] font-black uppercase tracking-wider border transition-all ${
                                (currentFrame.animationStyle || "fade") ===
                                style
                                  ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                                  : "bg-white/[0.02] border-white/5 text-white/20 hover:border-white/20"
                              }`}
                            >
                              {style}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-2 block">
                        ফ্রেম ইমেজ URL
                      </label>
                      <input
                        className="w-full bg-white/[0.03] border border-white/10 p-3 rounded-lg outline-none focus:border-emerald-500/50 transition-all text-[10px]"
                        value={currentFrame.backgroundImage || ""}
                        onChange={(e) =>
                          updateFrame(
                            activeFrameIndex,
                            "backgroundImage",
                            e.target.value,
                          )
                        }
                        placeholder="https://images.unsplash.com/..."
                      />
                    </div>
                  </div>

                  <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] flex justify-between items-center mb-3">
                    সাব-লিস্ট
                    <button
                      onClick={() => addSubPoint(activeFrameIndex)}
                      className="text-emerald-500 hover:text-emerald-400 font-bold text-[10px]"
                    >
                      + যুক্ত করুন
                    </button>
                  </label>
                  <div className="space-y-2">
                    {(currentFrame.subPoints || []).map(
                      (point: string, pIdx: number) => (
                        <div key={pIdx} className="flex gap-2 group">
                          <input
                            className="flex-1 bg-white/[0.01] border border-white/5 p-2.5 rounded-md font-bold text-[11px] outline-none focus:border-emerald-500/30"
                            value={point}
                            onChange={(e) =>
                              updateSubPoint(
                                activeFrameIndex,
                                pIdx,
                                e.target.value,
                              )
                            }
                          />
                          <button
                            onClick={() =>
                              removeSubPoint(activeFrameIndex, pIdx)
                            }
                            className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            ✕
                          </button>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- BOTTOM ROW: Advanced Pro Timeline --- */}
      <SceneTimeline
        frames={frames}
        setFrames={setFrames}
        activeFrameIndex={activeFrameIndex}
        setActiveFrameIndex={setActiveFrameIndex}
        addFrame={addFrame}
        removeFrame={removeFrame}
        duplicateFrame={duplicateFrame}
        primaryColor={primaryColor}
      />
    </div>
  );
};

export default Editor;
