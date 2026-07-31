import React, { useState, useEffect } from "react";
import { PageType, Settings, Airport } from "./types";
import { AIRPORTS_DATABASE } from "./data/airports";
import { loadSettings } from "./utils/storage";
import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { SimulatorContainer } from "./components/simulator/SimulatorContainer";
import { AirportExplorer } from "./components/AirportExplorer";
import { AircraftEncyclopedia } from "./components/AircraftEncyclopedia";
import { Leaderboard } from "./components/Leaderboard";
import { SettingsPage } from "./components/SettingsPage";
import { Documentation } from "./components/Documentation";
import { AboutPage } from "./components/AboutPage";
import { DisclaimerModal } from "./components/DisclaimerModal";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("home");
  const [settings, setSettings] = useState<Settings>(loadSettings());
  const [selectedAirportCode, setSelectedAirportCode] = useState<string>("KJFK");

  const currentAirport =
    AIRPORTS_DATABASE.find((a) => a.code === selectedAirportCode) || AIRPORTS_DATABASE[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      <DisclaimerModal />
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        settings={settings}
        setSettings={setSettings}
        isSimulationActive={currentPage === "simulator"}
      />

      <main className="flex-1">
        {currentPage === "home" && (
          <Home
            setCurrentPage={setCurrentPage}
            airports={AIRPORTS_DATABASE}
            onSelectAirport={(code) => setSelectedAirportCode(code)}
          />
        )}

        {currentPage === "simulator" && (
          <SimulatorContainer airport={currentAirport} settings={settings} />
        )}

        {currentPage === "airport-explorer" && (
          <AirportExplorer
            airports={AIRPORTS_DATABASE}
            onSelectAirport={(code) => setSelectedAirportCode(code)}
            setCurrentPage={setCurrentPage}
          />
        )}

        {currentPage === "encyclopedia" && <AircraftEncyclopedia />}

        {currentPage === "leaderboard" && <Leaderboard />}

        {currentPage === "settings" && (
          <SettingsPage settings={settings} setSettings={setSettings} />
        )}

        {currentPage === "documentation" && <Documentation />}

        {currentPage === "about" && <AboutPage />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 px-4 text-center text-xs font-mono text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            <span className="font-bold text-slate-300">AeroControl AI</span> — Air Traffic Control Web Simulator
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>No Auth Required</span>
            <span>•</span>
            <span>Local Storage Persistence</span>
            <span>•</span>
            <span>ICAO TRACON Vectoring</span>
          </div>
        </div>
        <div className="mt-3 text-center text-slate-500 text-[11px]">
          © 2026 Divy Lathiya. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
