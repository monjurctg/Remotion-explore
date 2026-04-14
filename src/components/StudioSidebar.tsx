import {
  Type,
  Palette,
  Download,
  Settings,
  Image as ImageIcon,
} from "lucide-react";

export type TabType =
  | "media"
  | "text"
  | "style"
  | "audio"
  | "export"
  | "settings";

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const StudioSidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
}) => {
  const tabs = [
    { id: "media", icon: <ImageIcon size={18} />, label: "Media" },
    { id: "text", icon: <Type size={18} />, label: "Text" },
    { id: "style", icon: <Palette size={18} />, label: "Style" },
    { id: "settings", icon: <Settings size={18} />, label: "Settings" },
    { id: "export", icon: <Download size={18} />, label: "Export" },
  ];

  return (
    <div className="w-[80px] bg-[#0c0d12] border-r border-white/5 flex flex-col items-center py-6 gap-6 h-full sticky top-0 z-[100]">
      {/* Small Pro Logo */}
      <div className="mb-4">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-400 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.2)] flex items-center justify-center font-black text-white text-xl overflow-hidden relative group">
          R
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-col gap-2 w-full px-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabType)}
            className={`flex flex-col items-center justify-center gap-1.5 py-4 rounded-xl transition-all duration-200 group relative ${
              activeTab === tab.id
                ? "bg-white/5 text-emerald-400 shadow-inner"
                : "text-white/20 hover:text-white/40 hover:bg-white/[0.02]"
            }`}
          >
            {activeTab === tab.id && (
              <div className="absolute left-0 w-1 h-6 bg-emerald-500 rounded-r-full" />
            )}
            <div
              className={`transition-transform duration-300 ${activeTab === tab.id ? "scale-105" : "group-hover:scale-105"}`}
            >
              {tab.icon}
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wider text-center leading-none">
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* Footer Info */}
      <div className="mt-auto pb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
      </div>
    </div>
  );
};
