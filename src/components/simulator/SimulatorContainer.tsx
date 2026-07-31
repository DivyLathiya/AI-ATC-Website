import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Aircraft,
  Airport,
  FlightStrip,
  RadioLog,
  SimulationStats,
  Settings,
  Weather,
} from "../../types";
import { RadarCanvas } from "./RadarCanvas";
import { AircraftPanel } from "./AircraftPanel";
import { WeatherPanel } from "./WeatherPanel";
import { CommsPanel } from "./CommsPanel";
import { FlightStrips } from "./FlightStrips";
import { AiAdvisor } from "./AiAdvisor";
import { ScorePanel } from "./ScorePanel";
import { soundFx } from "../../utils/audio";
import { recordHighScore } from "../../utils/storage";

interface SimulatorContainerProps {
  airport: Airport;
  settings: Settings;
}

const CALLSIGNS_POOL = [
  { callsign: "AAL422", airline: "American Airlines", type: "A320", category: "Medium" },
  { callsign: "DAL108", airline: "Delta Air Lines", type: "B738", category: "Medium" },
  { callsign: "UAL892", airline: "United Airlines", type: "B789", category: "Heavy" },
  { callsign: "BAW177", airline: "British Airways", type: "A350", category: "Heavy" },
  { callsign: "JAL006", airline: "Japan Airlines", type: "B789", category: "Heavy" },
  { callsign: "AFR010", airline: "Air France", type: "A320", category: "Medium" },
  { callsign: "SWA502", airline: "Southwest Airlines", type: "B738", category: "Medium" },
  { callsign: "DLH400", airline: "Lufthansa", type: "A350", category: "Heavy" },
];

export const SimulatorContainer: React.FC<SimulatorContainerProps> = ({ airport, settings }) => {
  // Aircraft & Radar State
  const [aircraftList, setAircraftList] = useState<Aircraft[]>([]);
  const [selectedAircraftId, setSelectedAircraftId] = useState<string | null>(null);
  const [flightStrips, setFlightStrips] = useState<FlightStrip[]>([]);
  const [radioLogs, setRadioLogs] = useState<RadioLog[]>([]);
  const [sweepAngle, setSweepAngle] = useState<number>(0);

  // Simulation Controls & Stats
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [stats, setStats] = useState<SimulationStats>({
    score: 5000,
    planesLanded: 0,
    planesDeparted: 0,
    separationViolations: 0,
    nearMisses: 0,
    totalTimeSec: 0,
    grade: "S",
    multiplier: 1,
  });

  // Weather State
  const [weather, setWeather] = useState<Weather>({
    windDirectionDeg: 240,
    windSpeedKt: 14,
    visibilityMiles: 10,
    altimeterInHg: 29.92,
    cloudCeilingFt: 4500,
    condition: "FEW_CLOUDS",
    tempC: 18,
    stormCells: [
      { id: "st1", x: -18, y: 12, radiusNm: 6, vx: 0.05, vy: -0.02, severity: "MODERATE" },
    ],
  });

  // Helper to append radio log
  const addRadioLog = useCallback(
    (sender: RadioLog["sender"], message: string, callsign?: string, type?: RadioLog["type"]) => {
      const newEntry: RadioLog = {
        id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
        sender,
        message,
        callsign,
        type: type || "NORMAL",
      };
      setRadioLogs((prev) => [...prev.slice(-40), newEntry]); // keep last 40 entries

      if (sender === "PILOT" && settings.sound.radioVoiceEnabled) {
        soundFx.speakRadioReadback(message, settings.sound.radioVoiceEnabled);
      }
    },
    [settings.sound.radioVoiceEnabled]
  );

  // Spawns a new flight
  const spawnTraffic = useCallback(
    (isEmergency: boolean = false) => {
      const pool = CALLSIGNS_POOL[Math.floor(Math.random() * CALLSIGNS_POOL.length)];
      const uniqueId = `ac_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
      const callsign = `${pool.callsign.substring(0, 3)}${Math.floor(100 + Math.random() * 899)}`;

      // Spawn on boundary (22 to 26 NM from center)
      const spawnAngleRad = Math.random() * Math.PI * 2;
      const spawnDistNm = 22 + Math.random() * 4;
      const spawnX = Math.cos(spawnAngleRad) * spawnDistNm;
      const spawnY = Math.sin(spawnAngleRad) * spawnDistNm;

      // Point towards center airport
      const headingToCenter =
        ((Math.atan2(spawnX, -spawnY) * (180 / Math.PI) + 180) % 360 + 360) % 360;

      const initialAltitude = isEmergency ? 8000 : 10000 + Math.floor(Math.random() * 6) * 1000;
      const initialSpeed = 220 + Math.floor(Math.random() * 4) * 10;

      const newAircraft: Aircraft = {
        id: uniqueId,
        callsign,
        airline: pool.airline,
        type: pool.type,
        category: pool.category as any,
        x: spawnX,
        y: spawnY,
        altitude: initialAltitude,
        targetAltitude: initialAltitude,
        heading: Math.round(headingToCenter),
        targetHeading: Math.round(headingToCenter),
        speed: initialSpeed,
        targetSpeed: initialSpeed,
        verticalSpeed: 0,
        squawk: isEmergency ? "7700" : `${Math.floor(1000 + Math.random() * 8999)}`,
        status: isEmergency ? "EMERGENCY" : "ENROUTE",
        history: [],
        fuelRemainingMin: isEmergency ? 12 : 45 + Math.floor(Math.random() * 30),
        emergencyReason: isEmergency ? "Engine #2 Low Oil Pressure" : undefined,
        origin: "ENROUTE",
        destination: airport.code,
      };

      setAircraftList((prev) => [...prev, newAircraft]);

      // Add corresponding Flight Strip
      const newStrip: FlightStrip = {
        id: `strip_${uniqueId}`,
        aircraftId: uniqueId,
        callsign,
        aircraftType: pool.type,
        departure: "ENROUTE",
        arrival: airport.code,
        assignedAltitude: initialAltitude,
        assignedHeading: Math.round(headingToCenter),
        assignedSpeed: initialSpeed,
        assignedRunway: airport.runways[0]?.id || "22R",
        state: "INBOUND",
        squawk: newAircraft.squawk,
        category: pool.category as any,
      };

      setFlightStrips((prev) => [...prev, newStrip]);

      if (isEmergency) {
        soundFx.playConflictAlarm();
        addRadioLog(
          "PILOT",
          `MAYDAY MAYDAY MAYDAY! ${callsign} declaring emergency, engine pressure drop! Requesting immediate priority vector to Runway ${airport.runways[0]?.id || "22R"}!`,
          callsign,
          "EMERGENCY"
        );
      } else {
        addRadioLog(
          "PILOT",
          `${airport.code} Approach, ${callsign} entering radar sector at FL${Math.round(
            initialAltitude / 100
          )}, heading ${Math.round(headingToCenter)}°.`,
          callsign
        );
      }
    },
    [airport, addRadioLog]
  );

  // Initialize initial traffic based on difficulty preset
  useEffect(() => {
    let initialCount = 4;
    if (settings.difficulty === "CADET") initialCount = 3;
    if (settings.difficulty === "CONTROLLER") initialCount = 6;
    if (settings.difficulty === "SENIOR") initialCount = 8;
    if (settings.difficulty === "EMERGENCY_MASTER") initialCount = 9;

    setAircraftList([]);
    setFlightStrips([]);
    setRadioLogs([]);

    for (let i = 0; i < initialCount; i++) {
      spawnTraffic(i === 0 && settings.difficulty === "EMERGENCY_MASTER");
    }

    addRadioLog("SYSTEM", `AeroControl Radar active for ${airport.name} (${airport.code}).`);
  }, [airport, settings.difficulty, spawnTraffic, addRadioLog]);

  // Main Simulation Physics & State Update Interval
  useEffect(() => {
    if (isPaused) return;

    const dt = 0.1 * speedMultiplier; // 100ms interval scaled by speed

    const interval = setInterval(() => {
      // 1. Rotate Radar Sweep Line Angle
      setSweepAngle((prev) => (prev + 3.5 * speedMultiplier) % 360);

      // 2. Increment Simulation Timer
      setStats((prev) => ({
        ...prev,
        totalTimeSec: prev.totalTimeSec + 1,
      }));

      // 3. Update Weather Storm Cells Movement
      setWeather((prev) => ({
        ...prev,
        stormCells: prev.stormCells.map((sc) => ({
          ...sc,
          x: sc.x > 30 ? -30 : sc.x + sc.vx * speedMultiplier,
          y: sc.y < -30 ? 30 : sc.y + sc.vy * speedMultiplier,
        })),
      }));

      // 4. Update Aircraft Positions and Physics
      setAircraftList((prevList) => {
        const nextList: Aircraft[] = [];
        let newlyLanded = 0;

        prevList.forEach((ac) => {
          let {
            x,
            y,
            heading,
            targetHeading,
            altitude,
            targetAltitude,
            speed,
            targetSpeed,
            verticalSpeed,
            status,
            history,
          } = ac;

          // Heading Turn Rate (Standard rate ~3 degrees per sec)
          let headingDiff = (targetHeading - heading + 540) % 360 - 180;
          if (Math.abs(headingDiff) > 0.5) {
            heading += Math.sign(headingDiff) * Math.min(Math.abs(headingDiff), 3.0 * dt);
            heading = (heading + 360) % 360;
          } else {
            heading = targetHeading;
          }

          // Altitude Rate of Change (1500 ft / min = 25 ft / sec)
          let altDiff = targetAltitude - altitude;
          if (Math.abs(altDiff) > 20) {
            verticalSpeed = Math.sign(altDiff) * 1500;
            altitude += Math.sign(altDiff) * Math.min(Math.abs(altDiff), 30 * dt * 10);
          } else {
            altitude = targetAltitude;
            verticalSpeed = 0;
          }

          // Speed Rate of Change (2 knots / sec)
          let speedDiff = targetSpeed - speed;
          if (Math.abs(speedDiff) > 0.5) {
            speed += Math.sign(speedDiff) * Math.min(Math.abs(speedDiff), 2.0 * dt);
          } else {
            speed = targetSpeed;
          }

          // Position Update in Nautical Miles
          const headingRad = (heading - 90) * (Math.PI / 180);
          const distCoveredNm = (speed / 3600) * dt * 5; // scaled speed
          x += Math.cos(headingRad) * distCoveredNm;
          y -= Math.sin(headingRad) * distCoveredNm;

          // Track Trail History (Ghost Trail trajectory memory)
          const newHistory = [...history, { x, y }].slice(-10);

          // Landing Condition Check: Near airport center (< 0.8 NM) AND altitude <= 250 FT
          const distToCenter = Math.hypot(x, y);
          if (distToCenter < 0.8 && altitude <= 350 && (status === "ON_FINAL" || status === "CLEARED_LAND")) {
            newlyLanded++;
            addRadioLog(
              "PILOT",
              `${ac.callsign} touchdown Runway ${ac.assignedRunway || "22R"}, vacating taxiway Alpha. Good day!`,
              ac.callsign
            );
            return; // Plane landed - remove from radar list!
          }

          nextList.push({
            ...ac,
            x,
            y,
            heading,
            altitude,
            speed,
            verticalSpeed,
            history: newHistory,
          });
        });

        if (newlyLanded > 0) {
          setStats((prev) => {
            const newLanded = prev.planesLanded + newlyLanded;
            const newScore = prev.score + newlyLanded * 1000;
            return {
              ...prev,
              planesLanded: newLanded,
              score: newScore,
              grade: newScore > 15000 ? "S" : newScore > 10000 ? "A" : "B",
            };
          });
        }

        // 5. Check Separation Minima Violations (< 3.0 NM horizontal AND < 1000 FT vertical)
        let hasConflict = false;
        for (let i = 0; i < nextList.length; i++) {
          nextList[i].isWarning = false;
        }

        for (let i = 0; i < nextList.length; i++) {
          for (let j = i + 1; j < nextList.length; j++) {
            const a = nextList[i];
            const b = nextList[j];
            const distNm = Math.hypot(a.x - b.x, a.y - b.y);
            const vertFt = Math.abs(a.altitude - b.altitude);

            if (distNm < 3.0 && vertFt < 1000) {
              a.isWarning = true;
              b.isWarning = true;
              hasConflict = true;
            }
          }
        }

        if (hasConflict && settings.sound.conflictBeepEnabled) {
          soundFx.playConflictAlarm();
        }

        return nextList;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPaused, speedMultiplier, settings.sound.conflictBeepEnabled, airport, addRadioLog]);

  // Command Updates Handler
  const handleUpdateAircraftCommand = (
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
  ) => {
    setAircraftList((prev) =>
      prev.map((ac) => (ac.id === id ? { ...ac, ...updates } : ac))
    );

    const targetAc = aircraftList.find((a) => a.id === id);
    if (readbackMsg && targetAc) {
      addRadioLog("ATC", readbackMsg, targetAc.callsign);
      setTimeout(() => {
        addRadioLog(
          "PILOT",
          `Wilco, ${readbackMsg.replace(`${targetAc.callsign}, `, "")} - ${targetAc.callsign}.`,
          targetAc.callsign
        );
      }, 800);
    }
  };

  // Custom User Radio Command Input Handler
  const handleSendCustomCommand = (commandText: string) => {
    const selectedAc = aircraftList.find((a) => a.id === selectedAircraftId) || aircraftList[0];
    if (!selectedAc) return;

    addRadioLog("ATC", commandText, selectedAc.callsign);

    // Parse simple numeric values
    const headingMatch = commandText.match(/heading\s*(\d{1,3})/i);
    const altMatch = commandText.match(/(\d{1,2}),?(\d{3})/i) || commandText.match(/FL\s*(\d{2,3})/i);
    const speedMatch = commandText.match(/speed\s*(\d{3})/i) || commandText.match(/(\d{3})\s*knots/i);

    let updates: Partial<Aircraft> = {};
    if (headingMatch) updates.targetHeading = Number(headingMatch[1]);
    if (altMatch) {
      const altVal = commandText.includes("FL") ? Number(altMatch[1]) * 100 : Number(altMatch[0].replace(",", ""));
      updates.targetAltitude = altVal;
    }
    if (speedMatch) updates.targetSpeed = Number(speedMatch[1]);

    if (Object.keys(updates).length > 0) {
      setAircraftList((prev) =>
        prev.map((ac) => (ac.id === selectedAc.id ? { ...ac, ...updates } : ac))
      );
    }

    setTimeout(() => {
      addRadioLog("PILOT", `Wilco, ${commandText} - ${selectedAc.callsign}.`, selectedAc.callsign);
    }, 1000);
  };

  const selectedAircraft = aircraftList.find((a) => a.id === selectedAircraftId) || null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-2 sm:p-4 lg:p-6 font-sans flex flex-col gap-4">
      {/* Top Score & Control Bar */}
      <ScorePanel
        stats={stats}
        isPaused={isPaused}
        onTogglePause={() => setIsPaused(!isPaused)}
        speedMultiplier={speedMultiplier}
        onChangeMultiplier={(m) => setSpeedMultiplier(m)}
        onSpawnTraffic={() => spawnTraffic(false)}
        onSpawnEmergency={() => spawnTraffic(true)}
        onResetSimulation={() => {
          setStats({
            score: 5000,
            planesLanded: 0,
            planesDeparted: 0,
            separationViolations: 0,
            nearMisses: 0,
            totalTimeSec: 0,
            grade: "S",
            multiplier: 1,
          });
          setAircraftList([]);
          spawnTraffic(false);
        }}
        difficulty={settings.difficulty}
      />

      {/* Main Radar Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        {/* Center/Left: Tactical Radar Display (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4 h-[640px]">
          <RadarCanvas
            airport={airport}
            aircraftList={aircraftList}
            selectedAircraftId={selectedAircraftId}
            onSelectAircraft={(id) => setSelectedAircraftId(id)}
            settings={settings}
            weather={weather}
            sweepAngle={sweepAngle}
          />
        </div>

        {/* Right Sidebar: Controls & Telemetry Panels (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <AircraftPanel
            aircraft={selectedAircraft}
            airport={airport}
            onUpdateAircraftCommand={handleUpdateAircraftCommand}
          />

          <AiAdvisor
            airport={airport}
            aircraftList={aircraftList}
            weather={weather}
            onApplyRecommendation={(cmd) => handleSendCustomCommand(cmd)}
          />
        </div>
      </div>

      {/* Bottom Row: Weather + Radio Comms + Flight Progress Strips */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4">
          <WeatherPanel weather={weather} airport={airport} />
        </div>

        <div className="lg:col-span-4">
          <CommsPanel
            logs={radioLogs}
            onSendCustomCommand={handleSendCustomCommand}
            voiceEnabled={settings.sound.radioVoiceEnabled}
            onToggleVoice={() =>
              soundFx.setMuted(!settings.sound.radioVoiceEnabled)
            }
            selectedCallsign={selectedAircraft?.callsign}
          />
        </div>

        <div className="lg:col-span-4">
          <FlightStrips
            flightStrips={flightStrips}
            activeAircraft={aircraftList}
            selectedAircraftId={selectedAircraftId}
            onSelectAircraft={(id) => setSelectedAircraftId(id)}
          />
        </div>
      </div>
    </div>
  );
};
