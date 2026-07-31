import React, { useState, useRef, useEffect } from "react";
import { RadioLog } from "../../types";
import { Radio, Send, Volume2, VolumeX, Mic, ShieldAlert, Sparkles } from "lucide-react";
import { soundFx } from "../../utils/audio";

interface CommsPanelProps {
  logs: RadioLog[];
  onSendCustomCommand: (text: string) => void;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  selectedCallsign?: string;
}

export const CommsPanel: React.FC<CommsPanelProps> = ({
  logs,
  onSendCustomCommand,
  voiceEnabled,
  onToggleVoice,
  selectedCallsign,
}) => {
  const [inputCommand, setInputCommand] = useState<string>("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCommand.trim()) return;
    soundFx.playRadioTransmit();
    onSendCustomCommand(inputCommand.trim());
    setInputCommand("");
  };

  const handleQuickPhrase = (phrase: string) => {
    const fullCmd = selectedCallsign ? `${selectedCallsign}, ${phrase}` : phrase;
    soundFx.playRadioTransmit();
    onSendCustomCommand(fullCmd);
  };

  return (
    <div className="bg-slate-900/95 border border-slate-800 rounded-xl p-4 text-slate-100 flex flex-col gap-3 shadow-xl h-80">
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
          <h3 className="text-xs font-bold font-mono text-slate-200 uppercase tracking-wider">
            VHF RADIO COMMUNICATIONS (121.50 MHz)
          </h3>
        </div>

        <button
          onClick={onToggleVoice}
          title={voiceEnabled ? "Mute Voice Readbacks" : "Enable Voice Readbacks"}
          className={`p-1 rounded flex items-center gap-1 text-[11px] font-mono border ${
            voiceEnabled
              ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
              : "bg-slate-800 text-slate-400 border-slate-700"
          }`}
        >
          {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          {voiceEnabled ? "Voice ON" : "Voice OFF"}
        </button>
      </div>

      {/* Radio Communications Log Stream */}
      <div
        ref={scrollRef}
        className="flex-1 bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-xs overflow-y-auto space-y-2 flex flex-col"
      >
        {logs.length === 0 ? (
          <div className="text-slate-600 text-center my-auto italic">
            Radio silent. Select aircraft and issue clearances...
          </div>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className={`p-1.5 rounded leading-relaxed border-l-2 ${
                log.sender === "ATC"
                  ? "bg-emerald-950/30 border-emerald-500 text-emerald-300"
                  : log.sender === "PILOT"
                  ? "bg-sky-950/30 border-sky-400 text-sky-200"
                  : log.sender === "AI_ADVISOR"
                  ? "bg-purple-950/30 border-purple-500 text-purple-300"
                  : "bg-rose-950/30 border-rose-500 text-rose-300"
              }`}
            >
              <div className="flex items-center justify-between text-[10px] opacity-75 mb-0.5">
                <span className="font-bold uppercase tracking-wider">
                  [{log.sender}] {log.callsign ? `- ${log.callsign}` : ""}
                </span>
                <span>{log.timestamp}</span>
              </div>
              <p className="font-semibold">{log.message}</p>
            </div>
          ))
        )}
      </div>

      {/* Quick Radio Phrases Bar */}
      {selectedCallsign && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-mono">
          <span className="text-slate-500 text-[10px] uppercase font-bold shrink-0">QUICK:</span>
          <button
            onClick={() => handleQuickPhrase("turn right heading 090")}
            className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded whitespace-nowrap"
          >
            Hd 090
          </button>
          <button
            onClick={() => handleQuickPhrase("descend and maintain 3,000")}
            className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded whitespace-nowrap"
          >
            Desc 3,000ft
          </button>
          <button
            onClick={() => handleQuickPhrase("reduce speed to 160 knots")}
            className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded whitespace-nowrap"
          >
            Spd 160kt
          </button>
          <button
            onClick={() => handleQuickPhrase("cleared ILS approach")}
            className="px-2 py-0.5 bg-cyan-900/60 hover:bg-cyan-800/80 text-cyan-200 rounded whitespace-nowrap"
          >
            ILS Appr
          </button>
        </div>
      )}

      {/* Radio Command Input Bar */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={inputCommand}
          onChange={(e) => setInputCommand(e.target.value)}
          placeholder={
            selectedCallsign
              ? `Command for ${selectedCallsign} (e.g. 'turn right heading 180')...`
              : "Type radio command or select flight..."
          }
          className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60"
        />
        <button
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold px-3 py-2 rounded-lg text-xs font-mono flex items-center gap-1 transition-colors"
        >
          <Send className="w-3.5 h-3.5" />
          <span>TRANSMIT</span>
        </button>
      </form>
    </div>
  );
};
