export type PageType =
  | "home"
  | "simulator"
  | "airport-explorer"
  | "encyclopedia"
  | "leaderboard"
  | "settings"
  | "documentation"
  | "about";

export type AircraftCategory = "Light" | "Medium" | "Heavy" | "Super";

export type AircraftStatus =
  | "ENROUTE"
  | "APPROACHING"
  | "ON_FINAL"
  | "CLEARED_LAND"
  | "LANDED"
  | "DEPARTING"
  | "CLEARED_TAKEOFF"
  | "HOLDING"
  | "EMERGENCY"
  | "GO_AROUND";

export interface Aircraft {
  id: string;
  callsign: string;
  airline: string;
  type: string;
  category: AircraftCategory;
  x: number; // Nautical miles from radar center (-30 to 30)
  y: number; // Nautical miles from radar center (-30 to 30)
  altitude: number; // Feet
  targetAltitude: number;
  heading: number; // Degrees (0-359)
  targetHeading: number;
  speed: number; // Knots
  targetSpeed: number;
  verticalSpeed: number; // Feet per min
  squawk: string;
  status: AircraftStatus;
  assignedRunway?: string;
  routeWaypoint?: string;
  history: Array<{ x: number; y: number }>;
  isSelected?: boolean;
  isWarning?: boolean; // Within 3NM & 1000ft of another plane
  emergencyReason?: string;
  fuelRemainingMin: number;
  origin: string;
  destination: string;
  isDeparture?: boolean;
}

export interface Runway {
  id: string;
  name: string; // e.g. "04L/22R"
  lengthFt: number;
  widthFt: number;
  headingDeg: number;
  startPos: { x: number; y: number }; // In radar NM offsets
  endPos: { x: number; y: number };
  ilsFrequency: string;
}

export interface Waypoint {
  name: string;
  x: number;
  y: number;
  type: "APPROACH" | "ENTRY" | "HOLDING";
}

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  elevationFt: number;
  lat: number;
  lon: number;
  runways: Runway[];
  waypoints: Waypoint[];
  gatesCount: number;
  description: string;
  overviewImageUrl: string;
}

export interface StormCell {
  id: string;
  x: number;
  y: number;
  radiusNm: number;
  vx: number;
  vy: number;
  severity: "LIGHT" | "MODERATE" | "SEVERE";
}

export interface Weather {
  windDirectionDeg: number;
  windSpeedKt: number;
  visibilityMiles: number;
  altimeterInHg: number;
  cloudCeilingFt: number;
  condition: "CLEAR" | "FEW_CLOUDS" | "RAIN_SHOWERS" | "THUNDERSTORM" | "HEAVY_FOG";
  tempC: number;
  stormCells: StormCell[];
}

export interface FlightStrip {
  id: string;
  aircraftId: string;
  callsign: string;
  aircraftType: string;
  departure: string;
  arrival: string;
  assignedAltitude: number;
  assignedHeading: number;
  assignedSpeed: number;
  assignedRunway: string;
  state: "INBOUND" | "ACTIVE_APPROACH" | "TOWER_LANDING" | "OUTBOUND" | "COMPLETED";
  squawk: string;
  category: AircraftCategory;
}

export interface RadioLog {
  id: string;
  timestamp: string;
  sender: "ATC" | "PILOT" | "SYSTEM" | "AI_ADVISOR";
  callsign?: string;
  message: string;
  type?: "NORMAL" | "COMMAND" | "WARNING" | "EMERGENCY";
}

export interface SimulationStats {
  score: number;
  planesLanded: number;
  planesDeparted: number;
  separationViolations: number;
  nearMisses: number;
  totalTimeSec: number;
  grade: "S" | "A" | "B" | "C" | "F";
  multiplier: number;
  isGameOver?: boolean;
}

export type GraphicsTheme = "CRT_GREEN" | "AMBER_TACTICAL" | "GLASS_COCKPIT" | "NIGHT_VISION";

export type DifficultyLevel = "CADET" | "CONTROLLER" | "SENIOR" | "EMERGENCY_MASTER";

export interface Settings {
  graphics: {
    theme: GraphicsTheme;
    rangeRingsCount: number;
    showVectorTrails: boolean;
    vectorTrailLengthMin: number;
    showWaypoints: boolean;
    showRunwayLines: boolean;
    showSpeedVectors: boolean;
    showStormOverlay: boolean;
  };
  sound: {
    masterVolume: number;
    effectsVolume: number;
    radioVoiceEnabled: boolean;
    conflictBeepEnabled: boolean;
  };
  difficulty: DifficultyLevel;
  units: {
    speed: "KNOTS";
    altitude: "FEET_FL";
    distance: "NAUTICAL_MILES";
  };
}

export interface HighScore {
  id: string;
  date: string;
  airportCode: string;
  difficulty: DifficultyLevel;
  score: number;
  planesLanded: number;
  durationMin: number;
  grade: "S" | "A" | "B" | "C" | "F";
}

export interface AircraftDatabaseItem {
  id: string;
  model: string;
  manufacturer: string;
  typeCode: string;
  category: AircraftCategory;
  cruiseSpeedKts: number;
  approachSpeedKts: number;
  maxAltitudeFt: number;
  seats: number;
  wingspanMeters: number;
  lengthMeters: number;
  description: string;
  imageUrl: string;
  funFact: string;
}
