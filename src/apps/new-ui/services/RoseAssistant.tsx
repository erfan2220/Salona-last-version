import { useQuery } from '@tanstack/react-query';
import { appointmentClient } from '@/utils/axios-interceptor';
import { appointmentQueryKeys } from '@appointment/utils/queryKeys';

export const useGetRoseFullReport = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.ROSE_FULL_REPORT],
    queryFn: async (): Promise<
      | {
          top_days_last_30_days: string[];
          least_busy_days_last_30_days: string[];
          appointments_of_last_week: number;
          appointments_of_this_week: number;
          appointments_so_far_this_week: number;
          average_weekly_appointment_last_30_days: number;
          loyal_customers_last_30_days: Array<{
            customer_name: string;
            customer_phone_number: string;
            visits: number;
          }>;
          inactive_customers_this_month: Array<{
            customer_name: string;
            customer_phone_number: string;
            visits: number;
          }>;
          get_repair_reminders_next_7_days: Array<{
            customer_name: string;
            customer_phone_number: string;
            jalali_date: string;
            service: string;
          }>;
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(`/generate_full_report`);
      return data;
    },
  });
};
