import React, { useState, useEffect } from "react";
import { HighScore, DifficultyLevel } from "../types";
import { loadHighScores } from "../utils/storage";
import { Trophy, Award, Filter, Medal, Calendar } from "lucide-react";

export const Leaderboard: React.FC = () => {
  const [scores, setScores] = useState<HighScore[]>([]);
  const [filterDifficulty, setFilterDifficulty] = useState<string>("ALL");

  useEffect(() => {
    setScores(loadHighScores());
  }, []);

  const filtered = scores.filter((s) =>
    filterDifficulty === "ALL" ? true : s.difficulty === filterDifficulty
  );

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
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            <h1 className="text-2xl sm:text-3xl font-extrabold font-mono tracking-wide text-slate-100">
              ATC CONTROLLER LEADERBOARD
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Local session scores, airspace grade ratings, and flight handling records.
          </p>
        </div>

        {/* Difficulty Filter */}
        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-mono">
          <Filter className="w-3.5 h-3.5 text-slate-400 ml-1" />
          {["ALL", "CADET", "CONTROLLER", "SENIOR", "EMERGENCY_MASTER"].map((diff) => (
            <button
              key={diff}
              onClick={() => setFilterDifficulty(diff)}
              className={`px-2.5 py-1 rounded transition-colors ${
                filterDifficulty === diff
                  ? "bg-emerald-500 text-slate-950 font-bold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {diff === "EMERGENCY_MASTER" ? "EMERGENCY" : diff}
            </button>
          ))}
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="grid grid-cols-12 bg-slate-950 p-4 font-mono text-xs font-bold text-slate-400 border-b border-slate-800 uppercase tracking-wider">
          <div className="col-span-1 text-center">RANK</div>
          <div className="col-span-3">AIRPORT & DATE</div>
          <div className="col-span-3">DIFFICULTY</div>
          <div className="col-span-2 text-center">LANDINGS</div>
          <div className="col-span-2 text-right">SCORE</div>
          <div className="col-span-1 text-center">GRADE</div>
        </div>

        <div className="divide-y divide-slate-800">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-slate-500 font-mono text-xs">
              No session records found for this difficulty filter.
            </div>
          ) : (
            filtered.map((item, index) => (
              <div
                key={item.id}
                className="grid grid-cols-12 p-4 items-center font-mono text-xs hover:bg-slate-800/40 transition-colors"
              >
                {/* Rank */}
                <div className="col-span-1 text-center font-extrabold text-sm text-slate-300">
                  {index === 0 ? (
                    <Medal className="w-5 h-5 text-amber-400 mx-auto" />
                  ) : index === 1 ? (
                    <Medal className="w-5 h-5 text-slate-300 mx-auto" />
                  ) : index === 2 ? (
                    <Medal className="w-5 h-5 text-amber-700 mx-auto" />
                  ) : (
                    `#${index + 1}`
                  )}
                </div>

                {/* Airport & Date */}
                <div className="col-span-3">
                  <span className="font-extrabold text-emerald-400 text-sm block">
                    {item.airportCode}
                  </span>
                  <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3 h-3 text-slate-600" />
                    {item.date} ({item.durationMin}m)
                  </span>
                </div>

                {/* Difficulty */}
                <div className="col-span-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-800 text-slate-300 border border-slate-700">
                    {item.difficulty}
                  </span>
                </div>

                {/* Landed */}
                <div className="col-span-2 text-center font-bold text-slate-200">
                  {item.planesLanded}
                </div>

                {/* Score */}
                <div className="col-span-2 text-right font-extrabold text-amber-400 text-sm">
                  {item.score.toLocaleString()}
                </div>

                {/* Grade */}
                <div className="col-span-1 text-center">
                  <span
                    className={`w-7 h-7 rounded-lg font-bold inline-flex items-center justify-center border text-xs ${getGradeColor(
                      item.grade
                    )}`}
                  >
                    {item.grade}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
