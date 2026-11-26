export interface User {
  id: number;
  name: string;
  email: string;
  badge: string;
  member_since: number;
}

export interface Spot {
  id: number;
  name: string;
  state: string;
  water_body: string;
  lat: number;
  lng: number;
  nearest_station: string | null;
  station_distance_m: number | null;
  is_favorite: boolean;
}

export interface NewSpot {
  name: string;
  lat: number;
  lng: number;
}

export interface HydroStation {
  id: number;
  name: string;
  code: string;
  lat: number;
  lng: number;
}

export type Trend = 'subindo' | 'estável' | 'descendo';

export interface Moon {
  phase: string;
  illumination: number; // 0–1
  description: string;
}

export interface Weather {
  temperature_c: number;
  pressure_hpa: number;
  pressure_trend: Trend;
  wind_speed_ms: number;
  wind_direction: string;
  description: string;
}

export interface River {
  station_name: string;
  water_body: string;
  city: string;
  station_code: string;
  level_cm: number;
  flow_m3s: number;
  trend: Trend;
}

export interface Conditions {
  spot_id: number;
  overall_score: number; // 0–100
  moon: Moon;
  weather: Weather;
  river: River | null;
  generated_at: string;
}

export interface SpeciesScore {
  id: number;
  slug: string;
  name: string;
  scientific_name: string;
  score: number; // 0–100
  baits: string[];
  tip: string;
  breakdown: Record<string, number>;
}

export interface ProfileStats {
  queries: number;
  favorites: number;
}
