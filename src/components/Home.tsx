import React from "react";
import { PageType, Airport } from "../types";
import {
  Radar,
  Play,
  Bot,
  Building2,
  BookOpen,
  Trophy,
  Sparkles,
  Radio,
  ShieldCheck,
  CloudRain,
  Compass,
  ArrowRight,
  Zap,
} from "lucide-react";
import { soundFx } from "../utils/audio";

interface HomeProps {
  setCurrentPage: (page: PageType) => void;
  airports: Airport[];
  onSelectAirport: (code: string) => void;
}

export const Home: React.FC<HomeProps> = ({
  setCurrentPage,
  airports,
  onSelectAirport,
}) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8 border-b border-emerald-500/20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        {/* Animated Radar Canvas Background Overlay */}
        <div className="absolute inset-0 opacity-15 pointer-events-none flex items-center justify-center">
          <div className="w-[800px] h-[800px] rounded-full border border-emerald-500/30 relative animate-[spin_12s_linear_infinite]">
            <div className="absolute inset-[15%] rounded-full border border-emerald-500/30" />
            <div className="absolute inset-[30%] rounded-full border border-emerald-500/30" />
            <div className="absolute inset-[45%] rounded-full border border-emerald-500/30" />
            <div className="absolute top-1/2 left-0 w-full h-px bg-emerald-500/20" />
            <div className="absolute left-1/2 top-0 w-px h-full bg-emerald-500/20" />
            <div className="absolute top-1/2 left-1/2 w-1/2 h-px bg-gradient-to-r from-emerald-400 to-transparent origin-left" />
          </div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold mb-6 shadow-lg shadow-emerald-950/40">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>POWERED BY GEMINI AI RADAR ENGINE</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl font-mono">
            Command the Skies with{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              AeroControl AI
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed font-sans font-light">
            The world's first AI-powered web Air Traffic Control radar simulator. Vector incoming jetliners, maintain 3NM separation, handle low-fuel emergencies, and sequence ILS approaches across world airports.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              id="hero_start_sim_btn"
              onClick={() => {
                soundFx.playClick();
                setCurrentPage("simulator");
              }}
              className="flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold text-sm font-mono px-7 py-4 rounded-xl shadow-xl shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>START RADAR SIMULATION</span>
            </button>

            <button
              id="hero_explore_airports_btn"
              onClick={() => {
                soundFx.playClick();
                setCurrentPage("airport-explorer");
              }}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-sm px-6 py-4 rounded-xl transition-all cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span>Airport Database</span>
            </button>
          </div>

          {/* Quick Stats Bar */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl font-mono text-left">
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-emerald-400">3NM / 1,000FT</div>
              <div className="text-xs text-slate-400 mt-1">ICAO Separation Minima</div>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-cyan-400">5 Major Hubs</div>
              <div className="text-xs text-slate-400 mt-1">KJFK, EGLL, RJTT, KSFO, OMDB</div>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-purple-400">Gemini AI</div>
              <div className="text-xs text-slate-400 mt-1">Real-Time Co-Pilot Advisor</div>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-amber-400">100% Local</div>
              <div className="text-xs text-slate-400 mt-1">No Login or Sign-up Needed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100">
            ENGINEERED FOR REALISTIC ATC PRECISION
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Experience realistic terminal radar approach control (TRACON) mechanics with modern AI co-pilot support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-900/90 p-6 rounded-2xl border border-slate-800 flex flex-col gap-4 hover:border-emerald-500/40 transition-colors shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Radar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-mono text-slate-100">
              Interactive Tactical Scope
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              HTML5 Canvas scope featuring 5NM range rings, compass rose, vector heading predictors, speed vectors, trail dots, and target datablocks.
            </p>
          </div>

          <div className="bg-slate-900/90 p-6 rounded-2xl border border-slate-800 flex flex-col gap-4 hover:border-purple-500/40 transition-colors shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-mono text-slate-100">
              Gemini AI ATC Advisor
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Automated neural scanner evaluating active aircraft positions, detecting separation bottlenecks, and recommending ILS approach vectors.
            </p>
          </div>

          <div className="bg-slate-900/90 p-6 rounded-2xl border border-slate-800 flex flex-col gap-4 hover:border-cyan-500/40 transition-colors shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Radio className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-mono text-slate-100">
              Voice Radio Readbacks
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Integrated speech synthesis engine broadcasting pilot radio readbacks, standard phraseology, and emergency MAYDAY calls.
            </p>
          </div>
        </div>
      </section>

      {/* Airport Hub Selection Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full bg-slate-900/40 border-t border-slate-800">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold font-mono text-slate-100">
              FEATURED AIRSPACE HUBS
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Select an international hub to launch terminal radar control.
            </p>
          </div>

          <button
            onClick={() => setCurrentPage("airport-explorer")}
            className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 hover:text-emerald-300"
          >
            <span>View All Airports</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {airports.slice(0, 3).map((apt) => (
            <div
              key={apt.code}
              onClick={() => {
                soundFx.playClick();
                onSelectAirport(apt.code);
                setCurrentPage("simulator");
              }}
              className="group bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-xl overflow-hidden cursor-pointer transition-all shadow-lg hover:scale-[1.02]"
            >
              <div className="h-40 overflow-hidden relative">
                <img
                  src={apt.overviewImageUrl}
                  alt={apt.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <span className="absolute top-3 right-3 font-mono text-xs font-extrabold px-2.5 py-1 rounded bg-slate-950/80 text-emerald-400 border border-emerald-500/30">
                  {apt.code}
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-bold font-mono text-slate-100 text-sm">{apt.name}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{apt.description}</p>
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-emerald-400">
                  <span>{apt.runways.length} Runways</span>
                  <span className="flex items-center gap-1 font-bold group-hover:translate-x-1 transition-transform">
                    Launch Scope <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
