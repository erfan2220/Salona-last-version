import { useQuery } from '@tanstack/react-query';
import { appointmentClient } from '@/utils/axios-interceptor';
import { appointmentQueryKeys } from '@appointment/utils/queryKeys';

export const useGetEntranceAds = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.ADS],
    queryFn: async (): Promise<
      { id: string | number; photo: string; link?: string } | undefined
    > => {
      const { data } = await appointmentClient.get('/get_entrance_ads', {
        headers: {
          hideSwal: true,
        },
      });
      if (!!data.message && (!data.id || !data.photo))
        return { id: '', photo: '' };
      return data;
    },
    retry: 0,
  });
};
