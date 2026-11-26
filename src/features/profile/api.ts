import { api, request } from '../../shared/api/client';
import { mockSpots, mockUser } from '../../shared/api/mock-data';
import type { ProfileStats, User } from '../../shared/types';

export function fetchProfile(): Promise<User> {
  return request(
    () => mockUser,
    async () => (await api.get<User>('/accounts/me/')).data,
  );
}

export function fetchProfileStats(): Promise<ProfileStats> {
  return request(
    () => ({ queries: 14, favorites: mockSpots.filter((s) => s.is_favorite).length }),
    async () => (await api.get<ProfileStats>('/accounts/me/stats/')).data,
  );
}
