import React from "react";
import { Settings, GraphicsTheme, DifficultyLevel } from "../types";
import { saveSettings } from "../utils/storage";
import { Settings as SettingsIcon, Monitor, Volume2, ShieldAlert, Sliders, Check } from "lucide-react";
import { soundFx } from "../utils/audio";

interface SettingsPageProps {
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ settings, setSettings }) => {
  const updateSettings = (updater: (prev: Settings) => Settings) => {
    soundFx.playClick();
    setSettings((prev) => {
      const updated = updater(prev);
      saveSettings(updated);
      return updated;
    });
  };

  const themes: { id: GraphicsTheme; name: string; desc: string; color: string }[] = [
    {
      id: "CRT_GREEN",
      name: "Tactical CRT Green",
      desc: "Classic phosphor green radar scope",
      color: "border-emerald-500 bg-emerald-950/40 text-emerald-300",
    },
    {
      id: "AMBER_TACTICAL",
      name: "Amber Tactical",
      desc: "High contrast amber radar display",
      color: "border-amber-500 bg-amber-950/40 text-amber-300",
    },
    {
      id: "GLASS_COCKPIT",
      name: "Glass Cockpit Cyan",
      desc: "Modern digital primary flight display blue",
      color: "border-sky-500 bg-sky-950/40 text-sky-300",
    },
    {
      id: "NIGHT_VISION",
      name: "Night Vision Ops",
      desc: "Dark stealth green for low-light rooms",
      color: "border-teal-500 bg-teal-950/40 text-teal-300",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto font-sans">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6 mb-8">
        <div className="flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-emerald-400" />
          <h1 className="text-2xl sm:text-3xl font-extrabold font-mono tracking-wide text-slate-100">
            SIMULATOR CONFIGURATION & PREFERENCES
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Customize radar scope theme, audio speech readbacks, difficulty level, and display vectors.
        </p>
      </div>

      <div className="space-y-8">
        {/* Scope Graphics Theme */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <Monitor className="w-5 h-5 text-emerald-400" />
            <h2 className="text-sm font-bold font-mono text-slate-100 uppercase tracking-wider">
              RADAR SCOPE GRAPHICS THEME
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {themes.map((t) => {
              const isSelected = settings.graphics.theme === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() =>
                    updateSettings((prev) => ({
                      ...prev,
                      graphics: { ...prev.graphics, theme: t.id },
                    }))
                  }
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between ${
                    isSelected ? t.color : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div>
                    <h3 className="font-bold font-mono text-sm">{t.name}</h3>
                    <p className="text-xs opacity-75 mt-0.5">{t.desc}</p>
                  </div>
                  {isSelected && <Check className="w-5 h-5 text-emerald-400 shrink-0" />}
                </div>
              );
            })}
          </div>

          {/* Display Vector Toggles */}
          <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <label className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer">
              <span>Show Vector Speed Lines</span>
              <input
                type="checkbox"
                checked={settings.graphics.showSpeedVectors}
                onChange={(e) =>
                  updateSettings((prev) => ({
                    ...prev,
                    graphics: { ...prev.graphics, showSpeedVectors: e.target.checked },
                  }))
                }
                className="accent-emerald-500 w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer">
              <span>Show Flight Track Trails</span>
              <input
                type="checkbox"
                checked={settings.graphics.showVectorTrails}
                onChange={(e) =>
                  updateSettings((prev) => ({
                    ...prev,
                    graphics: { ...prev.graphics, showVectorTrails: e.target.checked },
                  }))
                }
                className="accent-emerald-500 w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer">
              <span>Show Terminal Waypoints</span>
              <input
                type="checkbox"
                checked={settings.graphics.showWaypoints}
                onChange={(e) =>
                  updateSettings((prev) => ({
                    ...prev,
                    graphics: { ...prev.graphics, showWaypoints: e.target.checked },
                  }))
                }
                className="accent-emerald-500 w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer">
              <span>Show Weather Storm Overlay</span>
              <input
                type="checkbox"
                checked={settings.graphics.showStormOverlay}
                onChange={(e) =>
                  updateSettings((prev) => ({
                    ...prev,
                    graphics: { ...prev.graphics, showStormOverlay: e.target.checked },
                  }))
                }
                className="accent-emerald-500 w-4 h-4 cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Audio Preferences */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-emerald-400" />
            <h2 className="text-sm font-bold font-mono text-slate-100 uppercase tracking-wider">
              AUDIO & VOICE SPEECH SYNTHESIS
            </h2>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <label className="flex items-center justify-between p-3.5 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer">
              <div>
                <span className="font-bold text-slate-200 block">Pilot Voice Readbacks</span>
                <span className="text-[10px] text-slate-500">
                  Broadcast pilot readbacks using browser speech synthesis
                </span>
              </div>
              <input
                type="checkbox"
                checked={settings.sound.radioVoiceEnabled}
                onChange={(e) =>
                  updateSettings((prev) => ({
                    ...prev,
                    sound: { ...prev.sound, radioVoiceEnabled: e.target.checked },
                  }))
                }
                className="accent-emerald-500 w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer">
              <div>
                <span className="font-bold text-slate-200 block">Conflict Hazard Alarm Beep</span>
                <span className="text-[10px] text-slate-500">
                  Sound audio klaxon when aircraft violate 3NM separation
                </span>
              </div>
              <input
                type="checkbox"
                checked={settings.sound.conflictBeepEnabled}
                onChange={(e) =>
                  updateSettings((prev) => ({
                    ...prev,
                    sound: { ...prev.sound, conflictBeepEnabled: e.target.checked },
                  }))
                }
                className="accent-emerald-500 w-4 h-4 cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Difficulty Preset */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-emerald-400" />
            <h2 className="text-sm font-bold font-mono text-slate-100 uppercase tracking-wider">
              TRAFFIC DENSITY & DIFFICULTY PRESET
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
            {[
              { id: "CADET", name: "Cadet Controller", desc: "3 active flights, slow traffic, clear weather" },
              { id: "CONTROLLER", name: "Radar Controller", desc: "6 active flights, realistic traffic flow" },
              { id: "SENIOR", name: "Senior Supervisor", desc: "9 active flights + moving thunderstorm cells" },
              { id: "EMERGENCY_MASTER", name: "Emergency Master", desc: "10 flights + engine failures & low fuel emergencies" },
            ].map((d) => {
              const isSelected = settings.difficulty === d.id;
              return (
                <div
                  key={d.id}
                  onClick={() =>
                    updateSettings((prev) => ({
                      ...prev,
                      difficulty: d.id as DifficultyLevel,
                    }))
                  }
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between ${
                    isSelected
                      ? "bg-emerald-950/40 border-emerald-500 text-emerald-300"
                      : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div>
                    <h3 className="font-bold">{d.name}</h3>
                    <p className="text-[10px] opacity-75 mt-0.5">{d.desc}</p>
                  </div>
                  {isSelected && <Check className="w-5 h-5 text-emerald-400 shrink-0" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
