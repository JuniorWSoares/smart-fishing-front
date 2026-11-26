import { api, request } from '../../shared/api/client';
import { mockSpecies } from '../../shared/api/mock-data';
import type { SpeciesScore } from '../../shared/types';

export function fetchSpeciesScores(spotId: number): Promise<SpeciesScore[]> {
  return request(
    () => [...mockSpecies].sort((a, b) => b.score - a.score),
    async () =>
      (await api.get<SpeciesScore[]>('/species/scores/', { params: { spot: spotId } })).data,
  );
}
