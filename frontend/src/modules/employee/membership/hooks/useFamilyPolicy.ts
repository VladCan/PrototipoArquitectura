// src/modules/employee/membership/hooks/family-config.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export type DocumentoInput = {
  nombre: string;
  descripcion: string;
};

export type VinculoInput = {
  nombre: string;
  descripcion: string;
  costoInclusion: number;
  costoExclusion: number;
  costoCuotaMembresia: number;
  documentosSolicitados: DocumentoInput[];
};

export type VinculoResponse = {
  id: number;
  nombre: string;
  costoInclusion: number;
  costoExclusion: number;
  costoCuotaMembresia: number;
  documentosSolicitados: DocumentoInput[];
};

export const useFamilyConfigs = () =>
  useQuery<VinculoResponse[]>({
    queryKey: ["family-config"],
    queryFn: async () => {
      const { data } = await axios.get("/api/family-config");
      return data;
    },
  });

export const useCreateFamilyConfig = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: VinculoInput) =>
      axios.post("/api/family-config", input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["family-config"] }),
  });
};

export const useUpdateFamilyConfig = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: VinculoInput }) =>
      axios.put(`/api/family-config/${id}`, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["family-config"] }),
  });
};

export const useDeleteFamilyConfig = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => axios.delete(`/api/family-config/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["family-config"] }),
  });
};
