import React, { useState, useEffect } from "react";
import { Aircraft, Airport } from "../../types";
import {
  Navigation,
  ArrowUpRight,
  Gauge,
  Compass,
  CheckCircle2,
  AlertTriangle,
  PlaneLanding,
  PlaneTakeoff,
  RotateCcw,
  Radio,
  Send,
  Fuel,
} from "lucide-react";
import { soundFx } from "../../utils/audio";

interface AircraftPanelProps {
  aircraft: Aircraft | null;
  airport: Airport;
  onUpdateAircraftCommand: (
    id: string,
    updates: {
      targetHeading?: number;
      targetAltitude?: number;
      targetSpeed?: number;
      status?: Aircraft["status"];
      assignedRunway?: string;
      routeWaypoint?: string;
    },
    readbackMsg?: string
  ) => void;
}

export const AircraftPanel: React.FC<AircraftPanelProps> = ({
  aircraft,
  airport,
  onUpdateAircraftCommand,
}) => {
  const [headingInput, setHeadingInput] = useState<number>(0);
  const [altitudeInput, setAltitudeInput] = useState<number>(3000);
  const [speedInput, setSpeedInput] = useState<number>(180);
  const [selectedRunway, setSelectedRunway] = useState<string>("");

  useEffect(() => {
    if (aircraft) {
      setHeadingInput(aircraft.targetHeading || aircraft.heading);
      setAltitudeInput(aircraft.targetAltitude || aircraft.altitude);
      setSpeedInput(aircraft.targetSpeed || aircraft.speed);
      setSelectedRunway(aircraft.assignedRunway || airport.runways[0]?.id || "");
    }
  }, [aircraft, airport]);

  if (!aircraft) {
    return (
      <div className="h-full bg-slate-900/90 border border-slate-800 rounded-xl p-6 flex flex-col items-center justify-center text-center text-slate-400">
        <Navigation className="w-12 h-12 text-slate-600 mb-3 animate-pulse" />
        <h3 className="text-sm font-bold text-slate-300 font-mono">NO AIRCRAFT SELECTED</h3>
        <p className="text-xs text-slate-500 max-w-xs mt-1">
          Click any target blip on the radar screen to view vector controls and issue ATC clearances.
        </p>
      </div>
    );
  }

  const handleApplyHeading = (newHeading: number) => {
    const validHeading = (Math.round(newHeading) + 360) % 360;
    setHeadingInput(validHeading);
    soundFx.playClick();
    const readback = `${aircraft.callsign}, turn heading ${validHeading.toString().padStart(3, "0")}.`;
    onUpdateAircraftCommand(aircraft.id, { targetHeading: validHeading }, readback);
  };

  const handleApplyAltitude = (newAlt: number) => {
    const validAlt = Math.max(1000, Math.min(41000, Math.round(newAlt / 500) * 500));
    setAltitudeInput(validAlt);
    soundFx.playClick();
    const flStr = validAlt >= 18000 ? `Flight Level ${Math.round(validAlt / 100)}` : `${validAlt} feet`;
    const readback = `${aircraft.callsign}, maintain ${flStr}.`;
    onUpdateAircraftCommand(aircraft.id, { targetAltitude: validAlt }, readback);
  };

  const handleApplySpeed = (newSpd: number) => {
    const validSpd = Math.max(110, Math.min(480, Math.round(newSpd / 10) * 10));
    setSpeedInput(validSpd);
    soundFx.playClick();
    const readback = `${aircraft.callsign}, adjust speed to ${validSpd} knots.`;
    onUpdateAircraftCommand(aircraft.id, { targetSpeed: validSpd }, readback);
  };

  const handleClearILSApproach = () => {
    soundFx.playClick();
    const rwy = selectedRunway || airport.runways[0]?.id || "22R";
    const readback = `${aircraft.callsign}, cleared ILS approach Runway ${rwy}. Maintain 2,500 until established on final.`;
    onUpdateAircraftCommand(
      aircraft.id,
      {
        status: "ON_FINAL",
        assignedRunway: rwy,
        targetAltitude: 2500,
        targetSpeed: 150,
      },
      readback
    );
  };

  const handleClearLanding = () => {
    soundFx.playClick();
    const rwy = selectedRunway || airport.runways[0]?.id || "22R";
    const readback = `${aircraft.callsign}, Wind 240 at 12 knots. Cleared to land Runway ${rwy}.`;
    onUpdateAircraftCommand(
      aircraft.id,
      {
        status: "CLEARED_LAND",
        assignedRunway: rwy,
        targetAltitude: 0,
        targetSpeed: 130,
      },
      readback
    );
  };

  const handleClearTakeoff = () => {
    soundFx.playClick();
    const rwy = selectedRunway || airport.runways[0]?.id || "22R";
    const readback = `${aircraft.callsign}, Runway ${rwy}, wind aligned. Cleared for takeoff, climb to FL100.`;
    onUpdateAircraftCommand(
      aircraft.id,
      {
        status: "DEPARTING",
        assignedRunway: rwy,
        targetAltitude: 10000,
        targetSpeed: 250,
      },
      readback
    );
  };

  const handleHoldPattern = () => {
    soundFx.playClick();
    const readback = `${aircraft.callsign}, hold over current position, standard right turns.`;
    onUpdateAircraftCommand(
      aircraft.id,
      {
        status: "HOLDING",
      },
      readback
    );
  };

  return (
    <div className="bg-slate-900/95 border border-emerald-500/30 rounded-xl p-4 flex flex-col gap-4 text-slate-100 shadow-xl overflow-y-auto max-h-[680px]">
      {/* Selected Flight Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-extrabold font-mono text-emerald-400 tracking-wider">
              {aircraft.callsign}
            </h2>
            <span
              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase ${
                aircraft.category === "Heavy"
                  ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                  : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
              }`}
            >
              {aircraft.category} ({aircraft.type})
            </span>
          </div>
          <p className="text-xs text-slate-400">{aircraft.airline}</p>
        </div>

        <div className="text-right font-mono">
          <span
            className={`px-2 py-1 rounded text-xs font-bold uppercase inline-flex items-center gap-1 ${
              aircraft.status === "EMERGENCY"
                ? "bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse"
                : aircraft.status === "CLEARED_LAND"
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                : "bg-slate-800 text-slate-300"
            }`}
          >
            {aircraft.status === "EMERGENCY" && <AlertTriangle className="w-3 h-3" />}
            {aircraft.status}
          </span>
          <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-end gap-1">
            <Fuel className="w-3 h-3 text-amber-400" />
            <span>{aircraft.fuelRemainingMin}m fuel</span>
          </div>
        </div>
      </div>

      {/* Telemetry Tele-Cards */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <Compass className="w-3 h-3 text-emerald-400" />
            HEADING
          </div>
          <div className="text-base font-bold text-slate-100">
            {Math.round(aircraft.heading).toString().padStart(3, "0")}°
          </div>
          <div className="text-[10px] text-slate-500">TGT {aircraft.targetHeading}°</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3 text-cyan-400" />
            ALTITUDE
          </div>
          <div className="text-base font-bold text-slate-100">
            {aircraft.altitude.toLocaleString()} ft
          </div>
          <div className="text-[10px] text-slate-500">
            FL{Math.round(aircraft.targetAltitude / 100)}
          </div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <Gauge className="w-3 h-3 text-amber-400" />
            SPEED
          </div>
          <div className="text-base font-bold text-slate-100">{Math.round(aircraft.speed)} kt</div>
          <div className="text-[10px] text-slate-500">TGT {aircraft.targetSpeed}kt</div>
        </div>
      </div>

      {/* Heading Control */}
      <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-300">
          <span>VECTOR HEADING</span>
          <span className="text-emerald-400">{headingInput}°</span>
        </div>
        <input
          type="range"
          min={0}
          max={359}
          value={headingInput}
          onChange={(e) => setHeadingInput(Number(e.target.value))}
          onMouseUp={() => handleApplyHeading(headingInput)}
          className="w-full accent-emerald-500 cursor-pointer"
        />
        <div className="flex items-center justify-between gap-1 mt-1">
          <button
            onClick={() => handleApplyHeading(headingInput - 20)}
            className="flex-1 py-1 bg-slate-800 hover:bg-slate-700 rounded text-xs font-mono"
          >
            -20°
          </button>
          <button
            onClick={() => handleApplyHeading(headingInput - 10)}
            className="flex-1 py-1 bg-slate-800 hover:bg-slate-700 rounded text-xs font-mono"
          >
            -10°
          </button>
          <button
            onClick={() => handleApplyHeading(headingInput + 10)}
            className="flex-1 py-1 bg-slate-800 hover:bg-slate-700 rounded text-xs font-mono"
          >
            +10°
          </button>
          <button
            onClick={() => handleApplyHeading(headingInput + 20)}
            className="flex-1 py-1 bg-slate-800 hover:bg-slate-700 rounded text-xs font-mono"
          >
            +20°
          </button>
        </div>
      </div>

      {/* Altitude Control */}
      <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-300">
          <span>ASSIGN ALTITUDE</span>
          <span className="text-cyan-400">{altitudeInput.toLocaleString()} FT</span>
        </div>
        <input
          type="range"
          min={1000}
          max={35000}
          step={500}
          value={altitudeInput}
          onChange={(e) => setAltitudeInput(Number(e.target.value))}
          onMouseUp={() => handleApplyAltitude(altitudeInput)}
          className="w-full accent-cyan-500 cursor-pointer"
        />
        <div className="flex items-center justify-between gap-1 text-[11px] font-mono">
          <button
            onClick={() => handleApplyAltitude(2500)}
            className="flex-1 py-1 bg-slate-800 hover:bg-slate-700 rounded"
          >
            2,500
          </button>
          <button
            onClick={() => handleApplyAltitude(4000)}
            className="flex-1 py-1 bg-slate-800 hover:bg-slate-700 rounded"
          >
            4,000
          </button>
          <button
            onClick={() => handleApplyAltitude(8000)}
            className="flex-1 py-1 bg-slate-800 hover:bg-slate-700 rounded"
          >
            8,000
          </button>
          <button
            onClick={() => handleApplyAltitude(12000)}
            className="flex-1 py-1 bg-slate-800 hover:bg-slate-700 rounded"
          >
            FL120
          </button>
        </div>
      </div>

      {/* Speed Control */}
      <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-300">
          <span>SPEED CONTROL</span>
          <span className="text-amber-400">{speedInput} KTS</span>
        </div>
        <input
          type="range"
          min={120}
          max={350}
          step={10}
          value={speedInput}
          onChange={(e) => setSpeedInput(Number(e.target.value))}
          onMouseUp={() => handleApplySpeed(speedInput)}
          className="w-full accent-amber-500 cursor-pointer"
        />
      </div>

      {/* Runway Selection */}
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-mono text-slate-400">Target Runway:</label>
        <select
          value={selectedRunway}
          onChange={(e) => setSelectedRunway(e.target.value)}
          className="bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono rounded px-2.5 py-1"
        >
          {airport.runways.map((rwy) => (
            <option key={rwy.id} value={rwy.id}>
              {rwy.name}
            </option>
          ))}
        </select>
      </div>

      {/* Action Clearances Grid */}
      <div className="grid grid-cols-2 gap-2 mt-1">
        <button
          id="clear_ils_btn"
          onClick={handleClearILSApproach}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 rounded-lg text-xs font-mono font-semibold transition-all"
        >
          <PlaneLanding className="w-4 h-4" />
          Cleared ILS
        </button>

        <button
          id="clear_land_btn"
          onClick={handleClearLanding}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 rounded-lg text-xs font-mono font-semibold transition-all"
        >
          <CheckCircle2 className="w-4 h-4" />
          Cleared to Land
        </button>

        <button
          id="clear_takeoff_btn"
          onClick={handleClearTakeoff}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/40 rounded-lg text-xs font-mono font-semibold transition-all"
        >
          <PlaneTakeoff className="w-4 h-4" />
          Cleared Takeoff
        </button>

        <button
          id="hold_pattern_btn"
          onClick={handleHoldPattern}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 rounded-lg text-xs font-mono font-semibold transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          Hold Pattern
        </button>
      </div>
    </div>
  );
};
