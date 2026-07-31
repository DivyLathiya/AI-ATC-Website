import React from "react";
import { HelpCircle, BookOpen, ShieldCheck, Compass, Radio, Keyboard, Zap } from "lucide-react";

export const Documentation: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto font-sans">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6 mb-8">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-emerald-400" />
          <h1 className="text-2xl sm:text-3xl font-extrabold font-mono tracking-wide text-slate-100">
            AIR TRAFFIC CONTROL HANDBOOK
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Master terminal radar vectoring, ICAO standard radio phraseology, ILS approach procedures, and separation rules.
        </p>
      </div>

      <div className="space-y-8 font-mono text-xs">
        {/* Quick Start Guide */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-emerald-400">
            <Zap className="w-5 h-5" />
            <h2 className="text-sm font-bold uppercase tracking-wider">
              HOW TO PLAY & VECTOR TRAFFIC
            </h2>
          </div>

          <ol className="list-decimal list-inside space-y-2 text-slate-300 font-sans text-xs leading-relaxed">
            <li>
              <strong className="text-slate-100">Select a Radar Target:</strong> Click any aircraft blip on the main scope screen or its corresponding flight progress strip in the right-side rack.
            </li>
            <li>
              <strong className="text-slate-100">Vector Heading:</strong> Adjust the heading slider or turn controls (e.g. Turn Right 090°) to align the airplane toward the runway approach corridor.
            </li>
            <li>
              <strong className="text-slate-100">Manage Altitude:</strong> Descend inbound flights gradually (e.g., 10,000 ft → 4,000 ft → 2,500 ft) to intercept the ILS glide slope.
            </li>
            <li>
              <strong className="text-slate-100">Issue ILS Approach & Landing Clearance:</strong> Once aligned within 15° of runway heading and below 3,000 ft, click <strong className="text-cyan-400">"Cleared ILS"</strong> followed by <strong className="text-emerald-400">"Cleared to Land"</strong>.
            </li>
            <li>
              <strong className="text-slate-100">Maintain Separation:</strong> Keep aircraft separated by at least <strong>3 Nautical Miles horizontally</strong> OR <strong>1,000 feet vertically</strong> at all times!
            </li>
          </ol>
        </div>

        {/* Standard Phraseology Cheatsheet */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-cyan-400">
            <Radio className="w-5 h-5" />
            <h2 className="text-sm font-bold uppercase tracking-wider">
              ICAO / FAA STANDARD RADIO PHRASEOLOGY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="text-emerald-400 font-bold block mb-1">HEADING CLEARANCE</span>
              <p className="text-slate-300 font-mono text-[11px]">
                "American 422, turn right heading 220, vector for ILS Runway 22R."
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="text-cyan-400 font-bold block mb-1">ALTITUDE CLEARANCE</span>
              <p className="text-slate-300 font-mono text-[11px]">
                "Delta 108, descend and maintain 3,000 feet, QNH 29.92."
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="text-amber-400 font-bold block mb-1">SPEED ADJUSTMENT</span>
              <p className="text-slate-300 font-mono text-[11px]">
                "United 892, reduce speed to 160 knots for separation."
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="text-emerald-400 font-bold block mb-1">LANDING CLEARANCE</span>
              <p className="text-slate-300 font-mono text-[11px]">
                "British Airways 177, wind 240 at 12 knots, Runway 22R, cleared to land."
              </p>
            </div>
          </div>
        </div>

        {/* Squawk Transponder Codes */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-rose-400">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="text-sm font-bold uppercase tracking-wider">
              EMERGENCY TRANSPONDER SQUAWK CODES
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-rose-500/40 text-center">
              <span className="text-rose-400 text-lg font-extrabold block">SQUAWK 7700</span>
              <span className="text-slate-300 text-[11px] block mt-1">General Emergency (MAYDAY)</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/40 text-center">
              <span className="text-amber-400 text-lg font-extrabold block">SQUAWK 7600</span>
              <span className="text-slate-300 text-[11px] block mt-1">Radio Communication Loss</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-purple-500/40 text-center">
              <span className="text-purple-400 text-lg font-extrabold block">SQUAWK 7500</span>
              <span className="text-slate-300 text-[11px] block mt-1">Unlawful Interference / Hijack</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
