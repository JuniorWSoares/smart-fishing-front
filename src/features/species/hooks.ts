import { useQuery } from '@tanstack/react-query';
import { fetchSpeciesScores } from './api';

const THIRTY_MINUTES = 30 * 60 * 1000;

export function useSpeciesScores(spotId: number | undefined) {
  return useQuery({
    queryKey: ['species-scores', spotId],
    queryFn: () => fetchSpeciesScores(spotId!),
    enabled: spotId !== undefined,
    staleTime: THIRTY_MINUTES,
  });
}
