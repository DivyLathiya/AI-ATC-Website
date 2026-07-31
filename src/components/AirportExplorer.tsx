import React, { useState } from "react";
import { Airport, PageType } from "../types";
import { Building2, Search, Compass, MapPin, Layers, Radio, Play } from "lucide-react";
import { soundFx } from "../utils/audio";

interface AirportExplorerProps {
  airports: Airport[];
  onSelectAirport: (code: string) => void;
  setCurrentPage: (page: PageType) => void;
}

export const AirportExplorer: React.FC<AirportExplorerProps> = ({
  airports,
  onSelectAirport,
  setCurrentPage,
}) => {
  const [search, setSearch] = useState<string>("");
  const [selectedCode, setSelectedCode] = useState<string>(airports[0]?.code || "KJFK");

  const filtered = airports.filter(
    (a) =>
      a.code.toLowerCase().includes(search.toLowerCase()) ||
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.city.toLowerCase().includes(search.toLowerCase())
  );

  const activeAirport = airports.find((a) => a.code === selectedCode) || airports[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl sm:text-3xl font-extrabold font-mono tracking-wide text-slate-100">
              AIRPORT DATABASE & VECTOR MAPS
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Explore international runway layouts, ILS frequencies, terminal approach fixes, and elevation metrics.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search airport code, name, city..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60"
          />
        </div>
      </div>

      {/* Main Grid: Airport List (Left) + Detailed View (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Airport Cards List */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.map((apt) => {
            const isSelected = apt.code === activeAirport.code;
            return (
              <div
                key={apt.code}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedCode(apt.code);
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
                      {apt.code}
                    </span>
                    <span className="text-xs font-bold text-slate-200">{apt.city}, {apt.country}</span>
                  </div>
                  <div className="text-xs text-slate-400 line-clamp-1 mt-0.5">{apt.name}</div>
                </div>

                <div className="text-right font-mono text-xs text-slate-400 shrink-0">
                  <div>{apt.runways.length} Runways</div>
                  <div className="text-[10px] text-slate-500">{apt.elevationFt} FT ELEV</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Airport View */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col gap-6 shadow-2xl">
          {/* Header Banner */}
          <div className="relative h-56 rounded-xl overflow-hidden border border-slate-800">
            <img
              src={activeAirport.overviewImageUrl}
              alt={activeAirport.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 font-mono font-bold text-sm rounded border border-emerald-500/40">
                    {activeAirport.code}
                  </span>
                  <h2 className="text-lg font-bold font-mono text-slate-100">
                    {activeAirport.name}
                  </h2>
                </div>
                <div className="text-xs text-slate-300 flex items-center gap-1 mt-1 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>
                    {activeAirport.city}, {activeAirport.country} • Lat {activeAirport.lat}, Lon {activeAirport.lon}
                  </span>
                </div>
              </div>

              <button
                id="launch_sim_for_airport_btn"
                onClick={() => {
                  soundFx.playClick();
                  onSelectAirport(activeAirport.code);
                  setCurrentPage("simulator");
                }}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs font-mono px-4 py-2.5 rounded-lg shadow-lg transition-transform hover:scale-105"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Control Airspace</span>
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            {activeAirport.description}
          </p>

          {/* Runway Specifications Table */}
          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-bold font-mono text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-400" />
              RUNWAY SPECIFICATIONS & ILS FREQUENCIES
            </h3>

            <div className="space-y-2">
              {activeAirport.runways.map((rwy) => (
                <div
                  key={rwy.id}
                  className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-xs flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="font-extrabold text-emerald-400 text-sm">{rwy.name}</span>
                    <span className="text-[10px] text-slate-500 block">
                      Heading: {rwy.headingDeg}°
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-cyan-400 font-bold block">{rwy.ilsFrequency}</span>
                    <span className="text-[10px] text-slate-400">
                      {rwy.lengthFt.toLocaleString()} ft × {rwy.widthFt} ft
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal Approach Fixes / Waypoints */}
          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-bold font-mono text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              TERMINAL WAYPOINTS & FIXES
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {activeAirport.waypoints.map((wp) => (
                <div
                  key={wp.name}
                  className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono text-xs"
                >
                  <span className="font-extrabold text-slate-100 block">{wp.name}</span>
                  <span className="text-[10px] text-slate-500 uppercase">{wp.type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
