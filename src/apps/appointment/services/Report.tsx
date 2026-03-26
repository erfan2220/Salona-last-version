import { toast } from 'react-hot-toast';
import { appointmentClient } from '@/utils/axios-interceptor';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { IRepair, ISMSTransaction } from '@appointment/utils/types';
import { appointmentQueryKeys } from '@appointment/utils/queryKeys';

export const useGetRepairsInMonth = (year_month: string) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.REPAIRS, year_month],
    queryFn: async (): Promise<{ repairs: IRepair[] } | undefined> => {
      const { data } = await appointmentClient.get(
        `/get_user_repairs_in_month/${year_month}`,
      );
      return data;
    },
    enabled: !!year_month,
  });
};
export const useGetAllSMSTransactions = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.SMS_TRANSACTIONS],
    queryFn: async (): Promise<
      { sms_transactions: ISMSTransaction[] } | undefined
    > => {
      const { data } = await appointmentClient.get('/sms_transactions');
      return data;
    },
  });
};
export const useSendBonusSMSForRepair = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: {
      amount: number | string;
      days: number | string;
      appointment_id: number;
      pattern: string | null; // 565
    }) =>
      await appointmentClient.post('/send_bonus_sms_for_repair', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'پیام با موفقیت ارسال شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.USER_INFO],
        });
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.SMS_TRANSACTIONS],
        });
      }
    },
  });
};
