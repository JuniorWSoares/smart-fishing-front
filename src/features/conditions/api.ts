import { api, request } from '../../shared/api/client';
import { mockConditions } from '../../shared/api/mock-data';
import type { Conditions } from '../../shared/types';

export function fetchConditions(spotId: number): Promise<Conditions> {
  return request(
    () => ({ ...mockConditions, spot_id: spotId, generated_at: new Date().toISOString() }),
    async () => (await api.get<Conditions>('/conditions/', { params: { spot: spotId } })).data,
  );
}
