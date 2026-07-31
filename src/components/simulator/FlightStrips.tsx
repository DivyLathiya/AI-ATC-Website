import React from "react";
import { FlightStrip, Aircraft } from "../../types";
import { Plane, AlertTriangle, CheckCircle2, ChevronRight, Layers } from "lucide-react";
import { soundFx } from "../../utils/audio";

interface FlightStripsProps {
  flightStrips: FlightStrip[];
  activeAircraft: Aircraft[];
  selectedAircraftId: string | null;
  onSelectAircraft: (id: string | null) => void;
}

export const FlightStrips: React.FC<FlightStripsProps> = ({
  flightStrips,
  activeAircraft,
  selectedAircraftId,
  onSelectAircraft,
}) => {
  return (
    <div className="bg-slate-900/95 border border-slate-800 rounded-xl p-4 text-slate-100 flex flex-col gap-3 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-bold font-mono text-slate-200 uppercase tracking-wider">
            FLIGHT PROGRESS STRIPS ({flightStrips.length})
          </h3>
        </div>
        <span className="text-[10px] font-mono text-slate-400">
          Click strip to lock radar target
        </span>
      </div>

      {/* Flight Strip Rack Grid */}
      <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
        {flightStrips.length === 0 ? (
          <div className="text-slate-600 font-mono text-xs text-center py-6">
            No flight strips in active rack.
          </div>
        ) : (
          flightStrips.map((strip) => {
            const isSelected = strip.aircraftId === selectedAircraftId;
            const liveAc = activeAircraft.find((a) => a.id === strip.aircraftId);
            const isEmergency = liveAc?.status === "EMERGENCY";

            return (
              <div
                key={strip.id}
                onClick={() => {
                  soundFx.playClick();
                  onSelectAircraft(strip.aircraftId);
                }}
                className={`p-2.5 rounded-lg border font-mono text-xs transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  isSelected
                    ? "bg-slate-800 border-emerald-500 shadow-md shadow-emerald-900/20"
                    : isEmergency
                    ? "bg-rose-950/40 border-rose-500/80 animate-pulse"
                    : "bg-slate-950 border-slate-800 hover:border-slate-700"
                }`}
              >
                {/* Callsign & Type */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2.5 h-10 rounded ${
                      strip.category === "Heavy"
                        ? "bg-purple-500"
                        : strip.category === "Medium"
                        ? "bg-sky-500"
                        : "bg-emerald-500"
                    }`}
                  />
                  <div>
                    <div className="font-extrabold text-slate-100 flex items-center gap-2">
                      <span>{strip.callsign}</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        ({strip.aircraftType})
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>{strip.departure}</span>
                      <ChevronRight className="w-3 h-3 text-slate-600" />
                      <span>{strip.arrival}</span>
                    </div>
                  </div>
                </div>

                {/* Assigned Telemetry */}
                <div className="flex items-center gap-3 text-[11px] text-slate-300">
                  <div className="bg-slate-900 px-2 py-1 rounded border border-slate-800">
                    <span className="text-slate-500 text-[9px] block">ALT</span>
                    <span className="font-bold text-cyan-400">
                      FL{Math.round((liveAc?.altitude || strip.assignedAltitude) / 100)}
                    </span>
                  </div>

                  <div className="bg-slate-900 px-2 py-1 rounded border border-slate-800">
                    <span className="text-slate-500 text-[9px] block">HDG</span>
                    <span className="font-bold text-emerald-400">
                      {Math.round(liveAc?.heading || strip.assignedHeading)}°
                    </span>
                  </div>

                  <div className="bg-slate-900 px-2 py-1 rounded border border-slate-800">
                    <span className="text-slate-500 text-[9px] block">SPD</span>
                    <span className="font-bold text-amber-400">
                      {Math.round(liveAc?.speed || strip.assignedSpeed)}kt
                    </span>
                  </div>

                  <div className="bg-slate-900 px-2 py-1 rounded border border-slate-800 hidden sm:block">
                    <span className="text-slate-500 text-[9px] block">SQUAWK</span>
                    <span className="font-bold text-slate-300">{strip.squawk}</span>
                  </div>
                </div>

                {/* State Tag */}
                <div className="text-right">
                  <span
                    className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                      isEmergency
                        ? "bg-rose-500 text-slate-950"
                        : liveAc?.status === "CLEARED_LAND"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {liveAc?.status || strip.state}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
