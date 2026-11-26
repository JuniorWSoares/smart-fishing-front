import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createSpot, fetchSpots, fetchStations } from './api';

export const spotKeys = {
  all: ['spots'] as const,
  stations: ['stations'] as const,
};

export function useSpots() {
  return useQuery({ queryKey: spotKeys.all, queryFn: fetchSpots });
}

export function useStations() {
  return useQuery({ queryKey: spotKeys.stations, queryFn: fetchStations, staleTime: Infinity });
}

export function useCreateSpot() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSpot,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: spotKeys.all }),
  });
}
