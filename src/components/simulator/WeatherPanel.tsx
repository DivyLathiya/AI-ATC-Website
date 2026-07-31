import React from "react";
import { Weather, Airport } from "../../types";
import { CloudRain, Wind, Eye, Gauge, Compass, CloudLightning } from "lucide-react";

interface WeatherPanelProps {
  weather: Weather;
  airport: Airport;
}

export const WeatherPanel: React.FC<WeatherPanelProps> = ({ weather, airport }) => {
  return (
    <div className="bg-slate-900/95 border border-slate-800 rounded-xl p-4 text-slate-100 flex flex-col gap-3 shadow-lg">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <CloudRain className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs font-bold font-mono text-slate-200 uppercase tracking-wider">
            METAR WEATHER REPORT
          </h3>
        </div>
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
          {weather.condition}
        </span>
      </div>

      {/* Weather Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
        <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <Wind className="w-3 h-3 text-cyan-400" />
            WIND
          </div>
          <div className="font-bold text-slate-200">
            {weather.windDirectionDeg.toString().padStart(3, "0")}° / {weather.windSpeedKt} KT
          </div>
        </div>

        <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <Eye className="w-3 h-3 text-emerald-400" />
            VISIBILITY
          </div>
          <div className="font-bold text-slate-200">{weather.visibilityMiles} SM</div>
        </div>

        <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <Gauge className="w-3 h-3 text-purple-400" />
            ALTIMETER
          </div>
          <div className="font-bold text-slate-200">{weather.altimeterInHg} inHg</div>
        </div>

        <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <CloudLightning className="w-3 h-3 text-amber-400" />
            CEILING
          </div>
          <div className="font-bold text-slate-200">{weather.cloudCeilingFt.toLocaleString()} FT</div>
        </div>
      </div>

      {/* Raw METAR String */}
      <div className="bg-slate-950 p-2 rounded border border-slate-800 font-mono text-[11px] text-emerald-400/90 break-all leading-tight">
        {airport.code} {new Date().getUTCDate().toString().padStart(2, "0")}
        {new Date().getUTCHours().toString().padStart(2, "0")}00Z {weather.windDirectionDeg.toString().padStart(3, "0")}
        {weather.windSpeedKt}KT {weather.visibilityMiles}SM OVC
        {Math.round(weather.cloudCeilingFt / 100).toString().padStart(3, "0")} {weather.tempC}/
        {weather.tempC - 4} A{Math.round(weather.altimeterInHg * 100)} RMK AO2 RADAR STORM ACTIVE
      </div>
    </div>
  );
};
