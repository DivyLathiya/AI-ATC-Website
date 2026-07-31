import React, { useRef, useEffect, useState, useCallback } from "react";
import { Aircraft, Airport, Settings, Weather } from "../../types";
import { ZoomIn, ZoomOut, RefreshCw, Eye, EyeOff, Layers, CloudRain } from "lucide-react";

interface RadarCanvasProps {
  airport: Airport;
  aircraftList: Aircraft[];
  selectedAircraftId: string | null;
  onSelectAircraft: (id: string | null) => void;
  settings: Settings;
  weather: Weather;
  sweepAngle: number;
}

export const RadarCanvas: React.FC<RadarCanvasProps> = ({
  airport,
  aircraftList,
  selectedAircraftId,
  onSelectAircraft,
  settings,
  weather,
  sweepAngle,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Viewport pan & zoom state
  const [zoom, setZoom] = useState<number>(1.2);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Toggles for canvas overlays
  const [showRings, setShowRings] = useState<boolean>(true);
  const [showWaypoints, setShowWaypoints] = useState<boolean>(true);
  const [showWeatherOverlay, setShowWeatherOverlay] = useState<boolean>(settings.graphics.showStormOverlay);

  // Canvas theme colors
  const getThemeColors = useCallback(() => {
    switch (settings.graphics.theme) {
      case "AMBER_TACTICAL":
        return {
          bg: "#120a00",
          grid: "rgba(245, 158, 11, 0.15)",
          rings: "rgba(245, 158, 11, 0.25)",
          text: "#f59e0b",
          runway: "#fef3c7",
          sweep: "rgba(245, 158, 11, 0.12)",
          aircraft: "#f59e0b",
          selected: "#38bdf8",
          warning: "#ef4444",
        };
      case "GLASS_COCKPIT":
        return {
          bg: "#090d16",
          grid: "rgba(56, 189, 248, 0.15)",
          rings: "rgba(56, 189, 248, 0.22)",
          text: "#38bdf8",
          runway: "#e0f2fe",
          sweep: "rgba(56, 189, 248, 0.12)",
          aircraft: "#38bdf8",
          selected: "#f59e0b",
          warning: "#f43f5e",
        };
      case "NIGHT_VISION":
        return {
          bg: "#03120e",
          grid: "rgba(16, 185, 129, 0.18)",
          rings: "rgba(16, 185, 129, 0.25)",
          text: "#34d399",
          runway: "#a7f3d0",
          sweep: "rgba(16, 185, 129, 0.15)",
          aircraft: "#10b981",
          selected: "#facc15",
          warning: "#ff4d4d",
        };
      case "CRT_GREEN":
      default:
        return {
          bg: "#040e09",
          grid: "rgba(34, 197, 94, 0.15)",
          rings: "rgba(34, 197, 94, 0.25)",
          text: "#22c55e",
          runway: "#dcfce7",
          sweep: "rgba(34, 197, 94, 0.14)",
          aircraft: "#22c55e",
          selected: "#38bdf8",
          warning: "#ef4444",
        };
    }
  }, [settings.graphics.theme]);

  // Main Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colors = getThemeColors();
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2 + panOffset.x;
    const centerY = height / 2 + panOffset.y;

    // Scale factor: pixels per nautical mile (NM)
    // Default radar field of view is 30 NM radius
    const basePixelsPerNm = Math.min(width, height) / 60;
    const nmScale = basePixelsPerNm * zoom;

    // Clear canvas
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, width, height);

    // 1. Draw Grid Lines & Radar Scope Outer Circle
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

    // 2. Draw Concentric Range Rings (5NM, 10NM, 15NM, 20NM, 25NM, 30NM)
    if (showRings) {
      const ringIntervals = [5, 10, 15, 20, 25, 30];
      ringIntervals.forEach((rNm) => {
        const radiusPx = rNm * nmScale;
        ctx.strokeStyle = colors.rings;
        ctx.lineWidth = rNm % 10 === 0 ? 1.5 : 0.8;
        ctx.setLineDash(rNm % 10 === 0 ? [] : [4, 4]);

        ctx.beginPath();
        ctx.arc(centerX, centerY, radiusPx, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Ring Label
        ctx.fillStyle = colors.text;
        ctx.font = "10px monospace";
        ctx.fillText(`${rNm} NM`, centerX + 6, centerY - radiusPx + 12);
      });
    }

    // 3. Draw Compass Rose Bezel (360 degrees)
    const compassRadiusPx = 28 * nmScale;
    ctx.strokeStyle = colors.rings;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(centerX, centerY, compassRadiusPx, 0, Math.PI * 2);
    ctx.stroke();

    for (let deg = 0; deg < 360; deg += 30) {
      const rad = (deg - 90) * (Math.PI / 180);
      const x1 = centerX + (compassRadiusPx - 6) * Math.cos(rad);
      const y1 = centerY + (compassRadiusPx - 6) * Math.sin(rad);
      const x2 = centerX + compassRadiusPx * Math.cos(rad);
      const y2 = centerY + compassRadiusPx * Math.sin(rad);

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Degree Labels
      const textX = centerX + (compassRadiusPx + 14) * Math.cos(rad);
      const textY = centerY + (compassRadiusPx + 14) * Math.sin(rad);
      ctx.fillStyle = colors.text;
      ctx.font = "9px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const degStr = deg === 0 ? "360" : deg.toString().padStart(3, "0");
      ctx.fillText(degStr, textX, textY);
    }

    // 4. Draw Weather Storm Cells (if enabled)
    if (showWeatherOverlay && weather.stormCells?.length > 0) {
      weather.stormCells.forEach((cell) => {
        const cx = centerX + cell.x * nmScale;
        const cy = centerY - cell.y * nmScale;
        const radiusPx = cell.radiusNm * nmScale;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radiusPx);
        grad.addColorStop(0, "rgba(239, 68, 68, 0.4)");
        grad.addColorStop(0.6, "rgba(245, 158, 11, 0.25)");
        grad.addColorStop(1, "rgba(234, 179, 8, 0.0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radiusPx, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(239, 68, 68, 0.4)";
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      });
    }

    // 5. Draw Waypoints
    if (showWaypoints && airport.waypoints) {
      airport.waypoints.forEach((wp) => {
        const wx = centerX + wp.x * nmScale;
        const wy = centerY - wp.y * nmScale;

        ctx.strokeStyle = colors.text;
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (wp.type === "APPROACH") {
          // Diamond for approach fix
          ctx.moveTo(wx, wy - 5);
          ctx.lineTo(wx + 5, wy);
          ctx.lineTo(wx, wy + 5);
          ctx.lineTo(wx - 5, wy);
          ctx.closePath();
        } else {
          // Square for holding/entry
          ctx.rect(wx - 4, wy - 4, 8, 8);
        }
        ctx.stroke();

        ctx.fillStyle = colors.text;
        ctx.font = "9px monospace";
        ctx.textAlign = "left";
        ctx.fillText(wp.name, wx + 8, wy + 3);
      });
    }

    // 6. Draw Airport Runways & Extended Centerlines (ILS)
    if (airport.runways) {
      airport.runways.forEach((rw) => {
        const x1 = centerX + rw.startPos.x * nmScale;
        const y1 = centerY - rw.startPos.y * nmScale;
        const x2 = centerX + rw.endPos.x * nmScale;
        const y2 = centerY - rw.endPos.y * nmScale;

        // Runway line
        ctx.strokeStyle = colors.runway;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Extended ILS centerline guidelines (12 NM approach paths)
        const headingRad = (rw.headingDeg - 90) * (Math.PI / 180);
        const approachLenPx = 12 * nmScale;

        // Both approach vectors (front & back)
        [1, -1].forEach((dir) => {
          const ilsX = x1 - Math.cos(headingRad) * approachLenPx * dir;
          const ilsY = y1 - Math.sin(headingRad) * approachLenPx * dir;

          ctx.strokeStyle = "rgba(56, 189, 248, 0.3)";
          ctx.lineWidth = 1;
          ctx.setLineDash([2, 4]);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(ilsX, ilsY);
          ctx.stroke();
          ctx.setLineDash([]);

          // Tick marks along ILS every 3 NM
          for (let dist = 3; dist <= 12; dist += 3) {
            const tickX = x1 - Math.cos(headingRad) * (dist * nmScale) * dir;
            const tickY = y1 - Math.sin(headingRad) * (dist * nmScale) * dir;
            const perpX = Math.sin(headingRad) * 4;
            const perpY = -Math.cos(headingRad) * 4;

            ctx.beginPath();
            ctx.moveTo(tickX - perpX, tickY - perpY);
            ctx.lineTo(tickX + perpX, tickY + perpY);
            ctx.stroke();
          }
        });

        // Runway name label
        ctx.fillStyle = colors.runway;
        ctx.font = "10px monospace";
        ctx.textAlign = "center";
        ctx.fillText(rw.id, (x1 + x2) / 2, (y1 + y2) / 2 - 8);
      });
    }

    // 7. Draw Sweeping Radar Line
    const sweepRad = (sweepAngle - 90) * (Math.PI / 180);
    const sweepLenPx = 30 * nmScale;

    const gradSweep = ctx.createConicGradient(sweepRad, centerX, centerY);
    gradSweep.addColorStop(0, colors.sweep);
    gradSweep.addColorStop(0.12, "rgba(0,0,0,0)");
    gradSweep.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = gradSweep;
    ctx.beginPath();
    ctx.arc(centerX, centerY, sweepLenPx, 0, Math.PI * 2);
    ctx.fill();

    // Leading sweep line edge
    const edgeX = centerX + sweepLenPx * Math.cos(sweepRad);
    const edgeY = centerY + sweepLenPx * Math.sin(sweepRad);
    ctx.strokeStyle = colors.text;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(edgeX, edgeY);
    ctx.stroke();

    // 8. Draw Aircraft Targets
    aircraftList.forEach((ac) => {
      const px = centerX + ac.x * nmScale;
      const py = centerY - ac.y * nmScale;
      const isSelected = ac.id === selectedAircraftId;
      const isWarning = ac.isWarning;

      // History trail dots
      if (ac.history && settings.graphics.showVectorTrails) {
        ac.history.forEach((h, idx) => {
          const hx = centerX + h.x * nmScale;
          const hy = centerY - h.y * nmScale;
          const alpha = (idx + 1) / (ac.history.length + 1);
          ctx.fillStyle = isWarning ? `rgba(239,68,68,${alpha * 0.6})` : `rgba(34,197,94,${alpha * 0.5})`;
          ctx.beginPath();
          ctx.arc(hx, hy, 1.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Proximity hazard ring if in conflict warning state
      if (isWarning) {
        ctx.strokeStyle = colors.warning;
        ctx.lineWidth = 2;
        ctx.beginPath();
        // 3 NM separation ring around plane
        ctx.arc(px, py, 1.5 * nmScale, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Direction speed vector line
      if (settings.graphics.showSpeedVectors) {
        const headingRad = (ac.heading - 90) * (Math.PI / 180);
        // Vector length scales with speed (e.g., 3 min predictor)
        const vecLenNm = (ac.speed / 60) * 2; // 2 minute vector
        const vecPx = vecLenNm * nmScale;
        const vecX = px + Math.cos(headingRad) * vecPx;
        const vecY = py + Math.sin(headingRad) * vecPx;

        ctx.strokeStyle = isSelected ? colors.selected : isWarning ? colors.warning : colors.aircraft;
        ctx.lineWidth = isSelected ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(vecX, vecY);
        ctx.stroke();
      }

      // Aircraft Blip Symbol
      ctx.fillStyle = isSelected ? colors.selected : isWarning ? colors.warning : colors.aircraft;

      if (isSelected) {
        // Selection Box Glow
        ctx.strokeStyle = colors.selected;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px - 9, py - 9, 18, 18);
      }

      ctx.beginPath();
      // Square blip symbol
      ctx.rect(px - 4, py - 4, 8, 8);
      ctx.fill();

      // Aircraft Data Block Box
      ctx.fillStyle = isSelected ? colors.selected : isWarning ? colors.warning : colors.text;
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "left";

      const altFl = Math.round(ac.altitude / 100)
        .toString()
        .padStart(3, "0");
      const spdKts = Math.round(ac.speed / 10)
        .toString()
        .padStart(2, "0");
      const verticalArrow = ac.verticalSpeed > 200 ? "↑" : ac.verticalSpeed < -200 ? "↓" : "=";

      // Line 1: Callsign
      ctx.fillText(ac.callsign, px + 12, py - 6);
      // Line 2: Altitude + Vertical Arrow + Speed
      ctx.font = "9px monospace";
      ctx.fillText(`${altFl}${verticalArrow} ${spdKts} ${ac.type}`, px + 12, py + 5);
      // Line 3: Assigned Runway / Status if active
      if (ac.assignedRunway || ac.status === "EMERGENCY") {
        ctx.fillStyle = ac.status === "EMERGENCY" ? colors.warning : colors.text;
        ctx.fillText(ac.status === "EMERGENCY" ? `MAYDAY: ${ac.emergencyReason || "FUEL"}` : `RWY ${ac.assignedRunway}`, px + 12, py + 16);
      }
    });
  }, [
    airport,
    aircraftList,
    selectedAircraftId,
    settings,
    weather,
    sweepAngle,
    zoom,
    panOffset,
    showRings,
    showWaypoints,
    showWeatherOverlay,
    getThemeColors,
  ]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && canvasRef.current) {
        canvasRef.current.width = containerRef.current.clientWidth;
        canvasRef.current.height = containerRef.current.clientHeight;
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Click handler to select aircraft
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2 + panOffset.x;
    const centerY = height / 2 + panOffset.y;
    const basePixelsPerNm = Math.min(width, height) / 60;
    const nmScale = basePixelsPerNm * zoom;

    // Find clicked aircraft within 18px radius
    let foundId: string | null = null;
    let minDistance = 22; // max pixel threshold

    aircraftList.forEach((ac) => {
      const px = centerX + ac.x * nmScale;
      const py = centerY - ac.y * nmScale;
      const dist = Math.hypot(clickX - px, clickY - py);
      if (dist < minDistance) {
        minDistance = dist;
        foundId = ac.id;
      }
    });

    onSelectAircraft(foundId);
  };

  // Drag pan handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPanOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((prev) => Math.min(Math.max(prev - e.deltaY * 0.0015, 0.6), 3.5));
  };

  const resetViewport = () => {
    setZoom(1.2);
    setPanOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-slate-950 overflow-hidden select-none border border-emerald-500/30 rounded-xl shadow-2xl"
    >
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        className="w-full h-full cursor-crosshair block"
      />

      {/* Scope Controls Bar Overlay (Top Left) */}
      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 bg-slate-900/90 p-1.5 rounded-lg border border-slate-800 backdrop-blur-md shadow-md text-xs text-slate-300">
        <span className="font-mono text-emerald-400 font-bold px-1.5 uppercase">
          {airport.code} SCOPE
        </span>
        <div className="h-4 w-px bg-slate-800" />
        <button
          onClick={() => setShowRings(!showRings)}
          className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono ${
            showRings ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "text-slate-500"
          }`}
        >
          {showRings ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
          Rings
        </button>
        <button
          onClick={() => setShowWaypoints(!showWaypoints)}
          className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono ${
            showWaypoints ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "text-slate-500"
          }`}
        >
          <Layers className="w-3 h-3" />
          Fixes
        </button>
        <button
          onClick={() => setShowWeatherOverlay(!showWeatherOverlay)}
          className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono ${
            showWeatherOverlay ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" : "text-slate-500"
          }`}
        >
          <CloudRain className="w-3 h-3" />
          WX Radar
        </button>
      </div>

      {/* Scope Zoom & Center Controls Overlay (Bottom Right) */}
      <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-slate-800 backdrop-blur-md text-slate-300 shadow-md">
        <button
          onClick={() => setZoom((z) => Math.min(z + 0.25, 3.5))}
          title="Zoom In"
          className="p-1.5 hover:bg-slate-800 hover:text-emerald-400 rounded transition-colors"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <span className="font-mono text-[11px] text-emerald-400 px-1 font-bold">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={() => setZoom((z) => Math.max(z - 0.25, 0.6))}
          title="Zoom Out"
          className="p-1.5 hover:bg-slate-800 hover:text-emerald-400 rounded transition-colors"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <div className="h-4 w-px bg-slate-800 mx-0.5" />
        <button
          onClick={resetViewport}
          title="Recenter Scope"
          className="p-1.5 hover:bg-slate-800 hover:text-emerald-400 rounded transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
