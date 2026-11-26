import { api, request } from '../../shared/api/client';
import { mockSpots, mockStations } from '../../shared/api/mock-data';
import type { HydroStation, NewSpot, Spot } from '../../shared/types';

export function fetchSpots(): Promise<Spot[]> {
  return request(
    () => [...mockSpots],
    async () => (await api.get<Spot[]>('/spots/')).data,
  );
}

export function createSpot(payload: NewSpot): Promise<Spot> {
  return request(
    () => {
      const spot: Spot = {
        id: Date.now(),
        state: '',
        water_body: '',
        nearest_station: null,
        station_distance_m: null,
        is_favorite: false,
        ...payload,
      };
      mockSpots.push(spot);
      return spot;
    },
    async () => (await api.post<Spot>('/spots/', payload)).data,
  );
}

export function fetchStations(): Promise<HydroStation[]> {
  return request(
    () => [...mockStations],
    async () => (await api.get<HydroStation[]>('/environment/stations/')).data,
  );
}
