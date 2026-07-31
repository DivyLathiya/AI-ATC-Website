import React, { useState, useEffect } from "react";
import { AlertTriangle, ShieldAlert, CheckCircle2, XCircle } from "lucide-react";

export const DisclaimerModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [deniedError, setDeniedError] = useState<boolean>(false);

  useEffect(() => {
    const accepted = localStorage.getItem("aerocontrol_disclaimer_accepted");
    if (accepted !== "true") {
      setIsOpen(true);
    }
  }, []);

  if (!isOpen) return null;

  const handleAccept = () => {
    localStorage.setItem("aerocontrol_disclaimer_accepted", "true");
    setIsOpen(false);
  };

  const handleDeny = () => {
    setDeniedError(true);
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col">
        {/* Top Accent Header Bar */}
        <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-4 flex items-center gap-3">
          <div className="p-2.5 bg-amber-500/20 border border-amber-500/30 rounded-xl text-amber-400">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold font-mono uppercase tracking-wider text-amber-300">
              AEROCONTROL Terms & Disclaimer
            </h2>
            <p className="text-xs text-amber-200/70 font-mono">
              Action Required Before Proceeding
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 text-sm text-slate-300 leading-relaxed font-sans overflow-y-auto max-h-[70vh]">
          <p>
            Please note that the aircraft specifications and performance metrics provided in this application are for informational and educational purposes only.
          </p>
          <p>
            While every effort is made to ensure the accuracy of the database, aviation data is complex and subject to change. The information presented here may contain mistakes, errors, omissions, or outdated figures. Do not use this data for real-world flight planning, engineering, or any critical operational purposes.
          </p>

          {/* Warning notice shown when Deny is clicked */}
          {deniedError && (
            <div className="mt-4 p-3.5 bg-rose-950/40 border border-rose-500/50 rounded-xl text-rose-300 flex items-start gap-3 animate-shake">
              <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
              <div className="text-xs font-mono">
                <span className="font-bold text-rose-200 block">Access Restricted</span>
                Please accept the disclaimer to continue using AEROCONTROL.
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-950/80 border-t border-slate-800 p-4 px-6 flex flex-col sm:flex-row items-center justify-end gap-3">
          <button
            onClick={handleDeny}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-slate-100 font-mono text-xs font-semibold transition-all active:scale-95"
          >
            Deny
          </button>
          <button
            onClick={handleAccept}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs font-bold transition-all shadow-lg shadow-emerald-500/20 active:scale-95 flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            Accept & Continue
          </button>
        </div>
      </div>
    </div>
  );
};
