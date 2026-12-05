// ========================================
// STAFF HOOKS
// ========================================

import { approveStaff, deleteStaff, getStaff, staffApplication } from "@/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useStaff = () => {
  return useQuery({
    queryKey: ["staff"],
    queryFn: getStaff,
  });
};

export const useStaffApplication = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: staffApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff"] });
    },
  });
};

export const useApproveStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: approveStaff,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff"] });
    },
  });
};

export const useDeleteStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteStaff,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff"] });
    },
  });
};