// ========================================
// TECHNICIAN HOOKS
// ========================================

import { approveTechnician, deleteTechnician, getTechnicians, technicianApplication } from "@/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useTechnicians = () => {
  return useQuery({
    queryKey: ["technicians"],
    queryFn: getTechnicians,
  });
};

export const useTechnicianApplication = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: technicianApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["technicians"] });
    },
  });
};

export const useApproveTechnician = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: approveTechnician,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["technicians"] });
    },
  });
};

export const useDeleteTechnician = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTechnician,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["technicians"] });
    },
  });
};
