import { toast } from 'react-hot-toast';
import { appointmentClient } from '@/utils/axios-interceptor';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { appointmentQueryKeys } from '@appointment/utils/queryKeys';

export const useAddUserService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: { service: string }) =>
      await appointmentClient.post('/add_user_service', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'خدمات با موفقیت اضافه شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.USER_INFO],
        });
      }
    },
  });
};
export const useDeleteUserService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ service }: { service: string }) =>
      await appointmentClient.delete(`/delete_user_service/${service}`),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'خدمات با موفقیت حذف گردید');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.USER_INFO],
        });
      }
    },
  });
};
