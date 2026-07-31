import { HighScore, Settings } from "../types";

const STORAGE_KEYS = {
  SETTINGS: "aerocontrol_settings_v1",
  HIGH_SCORES: "aerocontrol_high_scores_v1",
  TUTORIALS: "aerocontrol_tutorials_v1",
  PREFERENCES: "aerocontrol_preferences_v1",
};

export const DEFAULT_SETTINGS: Settings = {
  graphics: {
    theme: "CRT_GREEN",
    rangeRingsCount: 5,
    showVectorTrails: true,
    vectorTrailLengthMin: 3,
    showWaypoints: true,
    showRunwayLines: true,
    showSpeedVectors: true,
    showStormOverlay: true,
  },
  sound: {
    masterVolume: 80,
    effectsVolume: 80,
    radioVoiceEnabled: true,
    conflictBeepEnabled: true,
  },
  difficulty: "CONTROLLER",
  units: {
    speed: "KNOTS",
    altitude: "FEET_FL",
    distance: "NAUTICAL_MILES",
  },
};

export function loadSettings(): Settings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (raw) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.warn("Failed to load settings from LocalStorage", e);
  }
  return DEFAULT_SETTINGS;
}

export function saveSettings(settings: Settings): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.warn("Failed to save settings to LocalStorage", e);
  }
}

export function loadHighScores(): HighScore[] {
  if (typeof window === "undefined") return getInitialMockScores();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HIGH_SCORES);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn("Failed to load high scores", e);
  }
  const initial = getInitialMockScores();
  saveHighScores(initial);
  return initial;
}

export function saveHighScores(scores: HighScore[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.HIGH_SCORES, JSON.stringify(scores));
  } catch (e) {
    console.warn("Failed to save high scores", e);
  }
}

export function recordHighScore(newScore: Omit<HighScore, "id" | "date">): HighScore[] {
  const current = loadHighScores();
  const entry: HighScore = {
    ...newScore,
    id: `score_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    date: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  };
  const updated = [entry, ...current]
    .sort((a, b) => b.score - a.score)
    .slice(0, 20); // Keep top 20
  saveHighScores(updated);
  return updated;
}

export function loadCompletedTutorials(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TUTORIALS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore
  }
  return [];
}

export function markTutorialCompleted(tutorialId: string): string[] {
  const current = loadCompletedTutorials();
  if (!current.includes(tutorialId)) {
    const updated = [...current, tutorialId];
    try {
      localStorage.setItem(STORAGE_KEYS.TUTORIALS, JSON.stringify(updated));
    } catch (e) {
      // ignore
    }
    return updated;
  }
  return current;
}

function getInitialMockScores(): HighScore[] {
  return [
    {
      id: "hs_1",
      date: "Jul 28, 2026",
      airportCode: "KJFK",
      difficulty: "SENIOR",
      score: 18450,
      planesLanded: 24,
      durationMin: 18,
      grade: "S",
    },
    {
      id: "hs_2",
      date: "Jul 26, 2026",
      airportCode: "EGLL",
      difficulty: "CONTROLLER",
      score: 14200,
      planesLanded: 18,
      durationMin: 15,
      grade: "A",
    },
    {
      id: "hs_3",
      date: "Jul 24, 2026",
      airportCode: "RJTT",
      difficulty: "CADET",
      score: 9800,
      planesLanded: 12,
      durationMin: 10,
      grade: "A",
    },
    {
      id: "hs_4",
      date: "Jul 20, 2026",
      airportCode: "OMDB",
      difficulty: "EMERGENCY_MASTER",
      score: 22100,
      planesLanded: 28,
      durationMin: 22,
      grade: "S",
    },
  ];
}
