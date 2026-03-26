import toast from 'react-hot-toast';
import { appointmentClient } from '@/utils/axios-interceptor';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { appointmentQueryKeys } from '@appointment/utils/queryKeys';
import type { IReservedAppointment } from '@appointment/utils/types';

export const useGetAllReservedAppointment = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.RESERVE_APPOINTMENT_REQUESTS],
    queryFn: async (): Promise<
      { appointments: IReservedAppointment[] } | undefined
    > => {
      const { data } = await appointmentClient.get(
        '/get_reserved_appointments_visit_card_for_artist',
      );
      return data;
    },
  });
};
export const useGetReservedAppointmentsInMonth = (year_month: string) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.RESERVE_APPOINTMENT_REQUESTS, year_month],
    queryFn: async (): Promise<IReservedAppointment[] | undefined> => {
      const { data } = await appointmentClient.post(
        '/get_appointments_visit_card_for_artist_by_date',
        {
          month: year_month,
        },
      );
      return data;
    },
    enabled: !!year_month,
  });
};
export const useGetReservedAppointmentById = (id?: string | number) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.RESERVE_APPOINTMENT_REQUESTS, id],
    queryFn: async (): Promise<IReservedAppointment | undefined> => {
      const { data } = await appointmentClient.get(
        `/get_reserved_appointments_visit_card_for_artist_using_id/${id}`,
      );
      return data.appointment;
    },
    enabled: !!id,
  });
};
export const useConfrimReservedAppointment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) =>
      await appointmentClient.put(
        `/confrim_reserved_appointments_visit_card_for_artist/${id}`,
      ),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'عملیات با موفقیت انجام شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.RESERVE_APPOINTMENT_REQUESTS],
        });
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.APPOINTMENT_LIST],
        });
      }
    },
  });
};
export const useGetUnConfirmedReservedAppointmentsCount = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.RESERVE_APPOINTMENT_REQUESTS, 'counter'],
    queryFn: async (): Promise<number | undefined> => {
      const { data } = await appointmentClient.get(
        '/get_user_deactive_reserved_appointments_count',
      );
      return data.appointment_counts;
    },
  });
};
export const useRejectReservedAppointment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) =>
      await appointmentClient.delete(`/delete_reserved_appointments/${id}`),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'لغو نوبت رزرو شده با موفقیت انجام شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.RESERVE_APPOINTMENT_REQUESTS],
        });
      }
    },
  });
};
