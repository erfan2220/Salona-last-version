import { appointmentClient } from '@/utils/axios-interceptor';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { appointmentQueryKeys } from '@appointment/utils/queryKeys';
import toast from 'react-hot-toast';
import {
  IAdminPersonel,
  IPersonel,
  IPersonelAccess,
} from '@appointment/utils/types';

export const useGetPersonelRelationShips = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.PERSONEL],
    queryFn: async (): Promise<
      | {
          as_admin: IPersonel[];
          as_personel: IAdminPersonel[];
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(
        '/list_personel_relationships',
      );
      return data;
    },
  });
};
export const useSendRequestToPersonel = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: { phone_number: string }) =>
      await appointmentClient.post('/request_personel', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'درخواست با موفقیت ارسال شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.PERSONEL],
        });
      }
    },
  });
};
export const useSendResponseToAdmin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: {
      admin_id: number;
      action: 'accept' | 'reject';
    }) =>
      await appointmentClient.post('/respond_personel_request', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'پاسخ با موفقیت ثبت شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.PERSONEL],
        });
      }
    },
  });
};
export const useCancelRelationship = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: { phone_number: string }) =>
      await appointmentClient.post(
        '/cancel_personel_relationship',
        requestBody,
      ),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? 'ارتباط پرسنلی با موفقیت لغو شد',
        );
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.PERSONEL],
        });
      }
    },
  });
};
export const useGetPersonelAccessList = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.PERSONEL_ACCESS],
    queryFn: async (): Promise<IPersonelAccess | undefined> => {
      const { data } = await appointmentClient.get('/get_accessibilities');
      return data;
    },
  });
};
export const useSetPersonelAccess = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: {
      personel_id: number;
      accessibility: number[];
    }) =>
      await appointmentClient.post('/set_personel_accessibility', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? 'دسترسی  پرسنل با موفقیت بروزرسانی شد',
        );
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.PERSONEL],
        });
      }
    },
  });
};
