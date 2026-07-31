import React, { useState } from "react";
import { AIRCRAFT_ENCYCLOPEDIA } from "../data/aircraftData";
import { BookOpen, Search, Gauge, ArrowUpRight, Users, Sparkles } from "lucide-react";
import { soundFx } from "../utils/audio";

export const AircraftEncyclopedia: React.FC = () => {
  const [search, setSearch] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>(AIRCRAFT_ENCYCLOPEDIA[0].id);

  const filtered = AIRCRAFT_ENCYCLOPEDIA.filter(
    (item) =>
      item.model.toLowerCase().includes(search.toLowerCase()) ||
      item.manufacturer.toLowerCase().includes(search.toLowerCase()) ||
      item.typeCode.toLowerCase().includes(search.toLowerCase())
  );

  const activeAircraft =
    AIRCRAFT_ENCYCLOPEDIA.find((item) => item.id === selectedId) || AIRCRAFT_ENCYCLOPEDIA[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl sm:text-3xl font-extrabold font-mono tracking-wide text-slate-100">
              AIRCRAFT ENCYCLOPEDIA
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Technical performance database, cruise speeds, approach profiles, wake turbulence categories, and dimensions.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search aircraft model, code, maker..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Aircraft List */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.map((ac) => {
            const isSelected = ac.id === activeAircraft.id;
            return (
              <div
                key={ac.id}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedId(ac.id);
                }}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                  isSelected
                    ? "bg-slate-900 border-emerald-500 shadow-lg shadow-emerald-950/40"
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-extrabold text-emerald-400">
                      {ac.typeCode}
                    </span>
                    <span className="text-xs font-bold text-slate-200">
                      {ac.manufacturer} {ac.model}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Cruise {ac.cruiseSpeedKts} kts • Approach {ac.approachSpeedKts} kts
                  </div>
                </div>

                <span
                  className={`px-2 py-1 rounded text-[10px] font-mono font-bold uppercase ${
                    ac.category === "Heavy"
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      : "bg-sky-500/20 text-sky-300 border border-sky-500/30"
                  }`}
                >
                  {ac.category}
                </span>
              </div>
            );
          })}
        </div>

        {/* Detailed Aircraft View */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col gap-6 shadow-2xl">
          {/* Hero Image */}
          <div className="relative h-64 rounded-xl overflow-hidden border border-slate-800">
            <img
              src={activeAircraft.imageUrl}
              alt={activeAircraft.model}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                  {activeAircraft.manufacturer}
                </span>
                <h2 className="text-2xl font-extrabold font-mono text-slate-100">
                  {activeAircraft.model} ({activeAircraft.typeCode})
                </h2>
              </div>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 font-mono font-bold text-xs rounded border border-emerald-500/40 uppercase">
                {activeAircraft.category} Wake
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            {activeAircraft.description}
          </p>

          {/* Performance Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                <Gauge className="w-3.5 h-3.5 text-amber-400" />
                CRUISE SPEED
              </div>
              <div className="font-extrabold text-slate-100 text-sm mt-1">
                {activeAircraft.cruiseSpeedKts} KT
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                <Gauge className="w-3.5 h-3.5 text-emerald-400" />
                APPROACH SPEED
              </div>
              <div className="font-extrabold text-slate-100 text-sm mt-1">
                {activeAircraft.approachSpeedKts} KT
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
                MAX CEILING
              </div>
              <div className="font-extrabold text-slate-100 text-sm mt-1">
                FL{Math.round(activeAircraft.maxAltitudeFt / 100)}
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-purple-400" />
                CAPACITY
              </div>
              <div className="font-extrabold text-slate-100 text-sm mt-1">
                {activeAircraft.seats} Seats
              </div>
            </div>
          </div>

          {/* Fun Fact Box */}
          <div className="bg-emerald-950/20 border border-emerald-500/30 p-4 rounded-xl flex items-start gap-3 text-xs">
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold font-mono text-emerald-300 block mb-0.5">
                AVIATION HISTORICAL FACT:
              </span>
              <p className="text-slate-300 leading-relaxed font-sans">{activeAircraft.funFact}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
