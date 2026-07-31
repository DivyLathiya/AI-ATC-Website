import React from "react";
import {
  Radar,
  Building2,
  BookOpen,
  Trophy,
  Settings as SettingsIcon,
  HelpCircle,
  Info,
  Radio,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { PageType, Settings } from "../types";
import { soundFx } from "../utils/audio";

interface NavbarProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
  isSimulationActive: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  settings,
  setSettings,
  isSimulationActive,
}) => {
  const toggleMute = () => {
    soundFx.playClick();
    const newMute = !settings.sound.radioVoiceEnabled;
    soundFx.setMuted(!newMute);
    setSettings((prev) => ({
      ...prev,
      sound: {
        ...prev.sound,
        radioVoiceEnabled: newMute,
      },
    }));
  };

  const navItems: { id: PageType; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: "home", label: "Home", icon: Radio },
    { id: "simulator", label: "ATC Simulator", icon: Radar },
    { id: "airport-explorer", label: "Airports", icon: Building2 },
    { id: "encyclopedia", label: "Encyclopedia", icon: BookOpen },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
    { id: "documentation", label: "Handbook", icon: HelpCircle },
    { id: "about", label: "About", icon: Info },
  ];

  return (
    <header className="bg-slate-950/90 border-b border-emerald-500/20 text-slate-100 sticky top-0 z-50 backdrop-blur-md shadow-lg shadow-black/40">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand logo & tagline */}
        <div
          onClick={() => {
            soundFx.playClick();
            setCurrentPage("home");
          }}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center p-0.5 shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-emerald-500/10 animate-pulse" />
              <Radar className="w-5 h-5 text-emerald-400 group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg tracking-wider bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent uppercase font-mono">
                AeroControl
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                AI radar
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              AI-Powered Air Traffic Control Simulator
            </p>
          </div>
        </div>

        {/* Center Nav tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                id={`nav_btn_${item.id}`}
                onClick={() => {
                  soundFx.playClick();
                  setCurrentPage(item.id);
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-emerald-400" : "text-slate-400"}`} />
                <span>{item.label}</span>
                {item.id === "simulator" && isSimulationActive && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping ml-0.5" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right side controls */}
        <div className="flex items-center gap-2">
          {/* Quick Start Radar button if on another page */}
          {currentPage !== "simulator" && (
            <button
              id="quick_start_radar_btn"
              onClick={() => {
                soundFx.playClick();
                setCurrentPage("simulator");
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-all shadow-md shadow-emerald-900/30 active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">Launch Radar</span>
            </button>
          )}

          {/* Sound Mute Toggle */}
          <button
            id="audio_toggle_btn"
            onClick={toggleMute}
            title={settings.sound.radioVoiceEnabled ? "Mute Audio" : "Unmute Audio"}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-800 transition-colors"
          >
            {settings.sound.radioVoiceEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-rose-400" />
            )}
          </button>

          {/* Settings Modal Toggle */}
          <button
            id="open_settings_btn"
            onClick={() => {
              soundFx.playClick();
              setCurrentPage("settings");
            }}
            title="Simulator Settings"
            className={`p-2 rounded-lg border transition-colors ${
              currentPage === "settings"
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                : "bg-slate-900 border-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-800"
            }`}
          >
            <SettingsIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Nav Bar underneath header */}
      <div className="lg:hidden flex items-center justify-around bg-slate-950 border-t border-slate-800/80 px-2 py-1.5 overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                soundFx.playClick();
                setCurrentPage(item.id);
              }}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-md text-[11px] whitespace-nowrap ${
                isActive ? "text-emerald-400 font-semibold" : "text-slate-400"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
