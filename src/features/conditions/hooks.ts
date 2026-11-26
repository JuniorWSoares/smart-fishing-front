import { useQuery } from '@tanstack/react-query';
import { fetchConditions } from './api';

const THIRTY_MINUTES = 30 * 60 * 1000;

/** Condições do local; o back-end já faz cache de ~30 min, então o front também não refaz a chamada antes disso. */
export function useConditions(spotId: number | undefined) {
  return useQuery({
    queryKey: ['conditions', spotId],
    queryFn: () => fetchConditions(spotId!),
    enabled: spotId !== undefined,
    staleTime: THIRTY_MINUTES,
  });
}
