import React from "react";
import { SimulationStats, DifficultyLevel } from "../../types";
import {
  Trophy,
  PlaneLanding,
  ShieldAlert,
  Play,
  Pause,
  FastForward,
  AlertTriangle,
  PlusCircle,
  Clock,
  RotateCcw,
} from "lucide-react";
import { soundFx } from "../../utils/audio";

interface ScorePanelProps {
  stats: SimulationStats;
  isPaused: boolean;
  onTogglePause: () => void;
  speedMultiplier: number;
  onChangeMultiplier: (m: number) => void;
  onSpawnTraffic: () => void;
  onSpawnEmergency: () => void;
  onResetSimulation: () => void;
  difficulty: DifficultyLevel;
}

export const ScorePanel: React.FC<ScorePanelProps> = ({
  stats,
  isPaused,
  onTogglePause,
  speedMultiplier,
  onChangeMultiplier,
  onSpawnTraffic,
  onSpawnEmergency,
  onResetSimulation,
  difficulty,
}) => {
  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "S":
        return "text-amber-400 border-amber-500/50 bg-amber-500/10";
      case "A":
        return "text-emerald-400 border-emerald-500/50 bg-emerald-500/10";
      case "B":
        return "text-cyan-400 border-cyan-500/50 bg-cyan-500/10";
      case "C":
        return "text-amber-300 border-amber-500/50 bg-amber-500/10";
      default:
        return "text-rose-400 border-rose-500/50 bg-rose-500/10";
    }
  };

  return (
    <div className="bg-slate-900/95 border border-slate-800 rounded-xl p-4 text-slate-100 flex flex-wrap items-center justify-between gap-4 shadow-xl">
      {/* Simulation Controls (Left) */}
      <div className="flex items-center gap-2">
        <button
          id="pause_resume_btn"
          onClick={() => {
            soundFx.playClick();
            onTogglePause();
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all shadow-md ${
            isPaused
              ? "bg-amber-500 text-slate-950 hover:bg-amber-400 animate-pulse"
              : "bg-emerald-600 hover:bg-emerald-500 text-slate-950"
          }`}
        >
          {isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
          <span>{isPaused ? "RESUME" : "PAUSE"}</span>
        </button>

        {/* Speed Multipliers */}
        <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-mono">
          {[1, 2, 4].map((m) => (
            <button
              key={m}
              onClick={() => {
                soundFx.playClick();
                onChangeMultiplier(m);
              }}
              className={`px-2 py-0.5 rounded transition-colors ${
                speedMultiplier === m ? "bg-emerald-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {m}x
            </button>
          ))}
        </div>

        {/* Timer */}
        <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 font-mono text-xs text-slate-300">
          <Clock className="w-3.5 h-3.5 text-emerald-400" />
          <span>{formatTime(stats.totalTimeSec)}</span>
        </div>
      </div>

      {/* Traffic Spawners & Reset (Center) */}
      <div className="flex items-center gap-2">
        <button
          id="spawn_plane_btn"
          onClick={() => {
            soundFx.playClick();
            onSpawnTraffic();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-mono transition-all"
        >
          <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span>Add Flight</span>
        </button>

        <button
          id="spawn_emergency_btn"
          onClick={() => {
            soundFx.playConflictAlarm();
            onSpawnEmergency();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-500/40 rounded-lg text-xs font-mono transition-all"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
          <span>MAYDAY Emergency</span>
        </button>

        <button
          id="reset_sim_btn"
          onClick={() => {
            soundFx.playClick();
            onResetSimulation();
          }}
          title="Reset Simulation Session"
          className="p-1.5 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 rounded-lg transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Score & Rating Stats (Right) */}
      <div className="flex items-center gap-4 font-mono text-xs">
        <div className="flex items-center gap-1.5">
          <PlaneLanding className="w-4 h-4 text-emerald-400" />
          <div className="text-right">
            <span className="text-[10px] text-slate-500 block">LANDED</span>
            <span className="font-bold text-slate-200">{stats.planesLanded}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4 text-rose-400" />
          <div className="text-right">
            <span className="text-[10px] text-slate-500 block">CONFLICTS</span>
            <span className={`font-bold ${stats.separationViolations > 0 ? "text-rose-400" : "text-slate-200"}`}>
              {stats.separationViolations}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 px-3 py-1 rounded-lg border border-slate-800">
          <div className="text-right">
            <span className="text-[10px] text-slate-500 block">SCORE</span>
            <span className="font-extrabold text-amber-400 text-sm">{stats.score.toLocaleString()}</span>
          </div>

          <div
            className={`w-8 h-8 rounded-lg font-bold font-mono text-sm flex items-center justify-center border ${getGradeColor(
              stats.grade
            )}`}
          >
            {stats.grade}
          </div>
        </div>
      </div>
    </div>
  );
};
