import { useQuery } from '@tanstack/react-query';
import { fetchProfileStats } from './api';

export function useProfileStats() {
  return useQuery({ queryKey: ['profile-stats'], queryFn: fetchProfileStats });
}
