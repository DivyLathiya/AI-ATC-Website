import React, { useState } from "react";
import { Aircraft, Airport, Weather } from "../../types";
import { Sparkles, Bot, AlertTriangle, CheckCircle, RefreshCw, Send } from "lucide-react";

interface AiAdvisorProps {
  airport: Airport;
  aircraftList: Aircraft[];
  weather: Weather;
  onApplyRecommendation?: (commandText: string) => void;
}

export const AiAdvisor: React.FC<AiAdvisorProps> = ({
  airport,
  aircraftList,
  weather,
  onApplyRecommendation,
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [queryInput, setQueryInput] = useState<string>("");
  const [advisorData, setAdvisorData] = useState<{
    advisorResponse: string;
    conflictsDetected?: boolean;
    conflictDetails?: string;
    recommendedClearances?: string[];
  } | null>(null);

  const handleFetchAiAdvice = async (customQuery?: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/atc/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          airport: { code: airport.code, name: airport.name },
          weather,
          aircraft: aircraftList.map((a) => ({
            callsign: a.callsign,
            type: a.type,
            category: a.category,
            altitudeFt: Math.round(a.altitude),
            speedKt: Math.round(a.speed),
            headingDeg: Math.round(a.heading),
            status: a.status,
            distanceNm: Math.round(Math.hypot(a.x, a.y) * 10) / 10,
            assignedRunway: a.assignedRunway,
            isEmergency: a.status === "EMERGENCY",
          })),
          query: customQuery || queryInput || "Analyze active radar separation, sequencing, and conflicts.",
        }),
      });

      const data = await res.json();
      setAdvisorData(data);
    } catch (err) {
      console.error("AI Advisor error:", err);
      setAdvisorData({
        advisorResponse:
          "Radar Advisory System: Maintain standard 3NM / 1,000FT separation minima. Sequence incoming flights on 10NM final.",
        conflictsDetected: false,
        recommendedClearances: [],
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/95 border border-purple-500/30 rounded-xl p-4 text-slate-100 flex flex-col gap-3 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold font-mono text-purple-300 uppercase tracking-wider flex items-center gap-1">
              AEROCONTROL AI RADAR CO-PILOT
              <Sparkles className="w-3 h-3 text-amber-400" />
            </h3>
            <p className="text-[10px] text-slate-400">Gemini-Powered ATC Separation & Tactical Advisor</p>
          </div>
        </div>

        <button
          onClick={() => handleFetchAiAdvice()}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-mono font-semibold transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>{loading ? "Analyzing..." : "Scan Radar"}</span>
        </button>
      </div>

      {/* AI Advisor Response Box */}
      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-xs flex flex-col gap-2">
        {loading ? (
          <div className="py-4 text-center text-purple-300 animate-pulse flex flex-col items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400 animate-spin" />
            <span>AI Radar Neural Engine evaluating separation trajectories...</span>
          </div>
        ) : advisorData ? (
          <>
            {/* Conflict Warning Banner if detected */}
            {advisorData.conflictsDetected && (
              <div className="flex items-center gap-2 bg-rose-950/60 text-rose-300 p-2 rounded border border-rose-500/50 animate-pulse">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="font-bold">
                  CONFLICT DETECTED: {advisorData.conflictDetails || "Less than 3NM separation!"}
                </span>
              </div>
            )}

            <p className="text-slate-200 leading-relaxed font-sans">{advisorData.advisorResponse}</p>

            {/* Recommended ATC Clearances */}
            {advisorData.recommendedClearances && advisorData.recommendedClearances.length > 0 && (
              <div className="mt-2 pt-2 border-t border-slate-800">
                <span className="text-[10px] text-purple-400 uppercase font-bold block mb-1">
                  RECOMMENDED ATC CLEARANCES:
                </span>
                <div className="space-y-1">
                  {advisorData.recommendedClearances.map((cmd, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between bg-slate-900 p-1.5 rounded border border-slate-800 hover:border-purple-500/40 text-[11px] text-purple-200"
                    >
                      <span>• {cmd}</span>
                      {onApplyRecommendation && (
                        <button
                          onClick={() => onApplyRecommendation(cmd)}
                          className="px-2 py-0.5 bg-purple-600/30 hover:bg-purple-600 text-purple-200 rounded text-[10px] font-bold uppercase transition-colors"
                        >
                          Transmit
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-slate-500 text-center py-2">
            Click <strong className="text-purple-300">"Scan Radar"</strong> to evaluate current airspace traffic vectors, ILS approach queues, and separation minima with Gemini AI.
          </div>
        )}
      </div>

      {/* Query AI Bar */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={queryInput}
          onChange={(e) => setQueryInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleFetchAiAdvice(queryInput)}
          placeholder="Ask AI Radar (e.g., 'Best sequence for AAL422 and DAL108?')..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-purple-500/60"
        />
        <button
          onClick={() => handleFetchAiAdvice(queryInput)}
          className="p-2 bg-purple-600/20 hover:bg-purple-600 text-purple-300 rounded-lg border border-purple-500/30"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
