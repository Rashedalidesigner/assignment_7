import { createAttachment, getAttachments } from "@/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useAttachments = () => {
  return useQuery({
    queryKey: ["attachments"],
    queryFn: getAttachments,
  });
};

export const useCreateAttachment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAttachment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attachments"] });
    },
  });
};
