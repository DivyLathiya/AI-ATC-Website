import React from "react";
import { Info, Radar, Bot, Radio, ShieldCheck, Heart, AlertTriangle } from "lucide-react";

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto font-sans">
      <div className="border-b border-slate-800 pb-6 mb-8">
        <div className="flex items-center gap-2">
          <Info className="w-6 h-6 text-emerald-400" />
          <h1 className="text-2xl sm:text-3xl font-extrabold font-mono tracking-wide text-slate-100">
            ABOUT AEROCONTROL AI
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          The World's First AI-Powered Air Traffic Control Web Simulator.
        </p>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 p-0.5 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Radar className="w-6 h-6 text-emerald-400 animate-spin" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold font-mono text-slate-100">AeroControl AI Simulator</h2>
            <span className="text-xs font-mono text-emerald-400">Version 1.0.0 (Web Edition)</span>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed font-sans">
          AeroControl AI was created to bring realistic, high-fidelity Terminal Radar Approach Control (TRACON) mechanics directly to web browsers. Powered by custom HTML5 Canvas vector math engines and Google Gemini AI, it provides real-time separation scanning, realistic turn rates, altitude rate physics, and voice radio synthesis.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs pt-4 border-t border-slate-800">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
              <Radar className="w-4 h-4" />
              PHYSICS ENGINE
            </div>
            <p className="text-slate-400 text-[11px] font-sans">
              Continuous trigonometric vector modeling with standard-rate 3°/sec turns, vertical speed ascent/descent profiles, and ILS glideslope capture.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="flex items-center gap-2 text-purple-400 font-bold mb-1">
              <Bot className="w-4 h-4" />
              GEMINI CO-PILOT
            </div>
            <p className="text-slate-400 text-[11px] font-sans">
              Server-side @google/genai integration offering real-time tactical conflict detection and standardized FAA/ICAO phraseology recommendations.
            </p>
          </div>
        </div>

        {/* Operational & Technical Disclaimer */}
        <div className="bg-amber-950/30 border border-amber-500/30 rounded-xl p-4 sm:p-5 text-amber-200/90 space-y-2">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-400 uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>Operational Disclaimer</span>
          </div>
          <p className="text-xs font-sans text-amber-100/80 leading-relaxed">
            Please note that the aircraft specifications and performance metrics provided in this application are for informational and educational purposes only.
          </p>
          <p className="text-xs font-sans text-amber-100/80 leading-relaxed">
            While every effort is made to ensure the accuracy of the database, aviation data is complex and subject to change. The information presented here may contain mistakes, errors, omissions, or outdated figures. Do not use this data for real-world flight planning, engineering, or any critical operational purposes.
          </p>
        </div>

        <div className="pt-6 border-t border-slate-800 text-center text-xs text-slate-500 font-mono flex items-center justify-center gap-1">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
          <span>for aviation enthusiasts worldwide. Zero login required.</span>
        </div>
      </div>
    </div>
  );
};
