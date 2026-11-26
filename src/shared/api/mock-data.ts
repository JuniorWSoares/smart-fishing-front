import type {
  Conditions,
  HydroStation,
  SpeciesScore,
  Spot,
  User,
} from '../types';

/* Dados de demonstração usados enquanto VITE_USE_MOCK=true. */

export const mockSpots: Spot[] = [
  {
    id: 1,
    name: 'Porto Alegre',
    state: 'Rio Grande do Sul',
    water_body: 'Delta do Jacuí',
    lat: -29.995,
    lng: -51.195,
    nearest_station: 'Est. Cais Mauá',
    station_distance_m: 1200,
    is_favorite: true,
  },
  {
    id: 2,
    name: 'Além Paraíba',
    state: 'Minas Gerais',
    water_body: 'Rio Paraíba do Sul',
    lat: -21.8778,
    lng: -42.6967,
    nearest_station: null,
    station_distance_m: null,
    is_favorite: true,
  },
  {
    id: 3,
    name: 'Mostardas',
    state: 'Rio Grande do Sul',
    water_body: 'Lagoa do Peixe',
    lat: -31.1642,
    lng: -50.9161,
    nearest_station: null,
    station_distance_m: null,
    is_favorite: true,
  },
  {
    id: 4,
    name: 'Guaíba',
    state: 'Rio Grande do Sul',
    water_body: 'Lago Guaíba',
    lat: -30.1139,
    lng: -51.3253,
    nearest_station: null,
    station_distance_m: null,
    is_favorite: false,
  },
  {
    id: 5,
    name: 'Estrela',
    state: 'Rio Grande do Sul',
    water_body: 'Rio Taquari',
    lat: -29.499,
    lng: -51.9531,
    nearest_station: null,
    station_distance_m: null,
    is_favorite: false,
  },
];

export const mockStations: HydroStation[] = [
  { id: 1, name: 'Est. Cais Mauá', code: '87450004', lat: -30.0333, lng: -51.2286 },
  { id: 2, name: 'Est. Guaíba', code: '87300010', lat: -30.0917, lng: -51.2667 },
  { id: 3, name: 'Est. Taquari', code: '87540002', lat: -29.5, lng: -51.9 },
];

export const mockConditions: Conditions = {
  spot_id: 1,
  overall_score: 87,
  moon: {
    phase: 'Lua Nova',
    illumination: 0.01,
    description: 'influencia o comportamento dos peixes',
  },
  weather: {
    temperature_c: 24,
    pressure_hpa: 1014,
    pressure_trend: 'estável',
    wind_speed_ms: 1.9,
    wind_direction: 'NE',
    description: 'Parcialmente nublado',
  },
  river: {
    station_name: 'Est. Cais Mauá',
    water_body: 'Delta do Jacuí',
    city: 'Porto Alegre',
    station_code: '87450004',
    level_cm: 139,
    flow_m3s: 865,
    trend: 'estável',
  },
  generated_at: new Date().toISOString(),
};

export const mockSpecies: SpeciesScore[] = [
  {
    id: 1,
    slug: 'tucunare',
    name: 'Tucunaré',
    scientific_name: 'Cichla spp.',
    score: 87,
    baits: ['Minhoca', 'Isca artificial'],
    tip: 'Melhor horário entre 06:00 e 09:00. Águas calmas favorecem a fisga.',
    breakdown: { temperatura: 90, pressão: 80, vento: 85, lua: 70, 'tendência do rio': 88 },
  },
  {
    id: 2,
    slug: 'traira',
    name: 'Traíra',
    scientific_name: 'Hoplias malabaricus',
    score: 74,
    baits: ['Lambari vivo', 'Sapo artificial'],
    tip: 'Ativa em áreas com vegetação densa. Procure por sombras.',
    breakdown: { temperatura: 75, pressão: 70, vento: 60, lua: 80, 'tendência do rio': 65 },
  },
  {
    id: 3,
    slug: 'lambari',
    name: 'Lambari',
    scientific_name: 'Astyanax spp.',
    score: 58,
    baits: ['Massa', 'Pão'],
    tip: 'Cardumes dispersos. Requer paciência e iscas leves.',
    breakdown: { temperatura: 60, pressão: 55, vento: 65, lua: 50, 'tendência do rio': 55 },
  },
  {
    id: 4,
    slug: 'piau',
    name: 'Piau',
    scientific_name: 'Leporinus spp.',
    score: 32,
    baits: ['Milho', 'Coração de boi'],
    tip: 'Pouca atividade. Água fria e turva reduzem a alimentação.',
    breakdown: { temperatura: 40, pressão: 30, vento: 25, lua: 35, 'tendência do rio': 30 },
  },
];

export const mockUser: User = {
  id: 1,
  name: 'Carlos Oliveira',
  email: 'carlos.oliveira@email.com',
  badge: 'Entusiasta',
  member_since: 2025,
};
