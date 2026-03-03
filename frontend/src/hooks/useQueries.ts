import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { DetailedPrescription } from '../backend';

export function useGetAllPrescriptions() {
  const { actor, isFetching } = useActor();

  return useQuery<DetailedPrescription[]>({
    queryKey: ['prescriptions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPrescriptions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPrescriptionHistory(patientName: string) {
  const { actor, isFetching } = useActor();

  return useQuery<DetailedPrescription[]>({
    queryKey: ['prescriptions', 'patient', patientName],
    queryFn: async () => {
      if (!actor || !patientName) return [];
      return actor.getPrescriptionHistory(patientName);
    },
    enabled: !!actor && !isFetching && !!patientName,
  });
}

export function useGeneratePrescription() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<
    DetailedPrescription,
    Error,
    { patientName: string; age: number; symptoms: string[]; condition: string }
  >({
    mutationFn: async ({ patientName, age, symptoms, condition }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.generateDetailedPrescription(patientName, BigInt(age), symptoms, condition);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['prescriptions'] });
    },
  });
}
