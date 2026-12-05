import { createComplaint, deleteComplaint, getComplaints, updateComplaint } from "@/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useComplaints = () => {
  return useQuery({
    queryKey: ["complaints"],
    queryFn: getComplaints,
  });
};

export const useCreateComplaint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createComplaint,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["complaints"] });
    },
  });
};

export const useUpdateComplaint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ payload, id }: {
      payload: Parameters<typeof updateComplaint>[0];
      id: string;
    }) => updateComplaint(payload, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["complaints"] });
    },
  });
};

export const useDeleteComplaint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteComplaint,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["complaints"] });
    },
  });
};
