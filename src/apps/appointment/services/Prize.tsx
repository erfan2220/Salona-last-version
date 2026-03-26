import toast from 'react-hot-toast';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  IPrize,
  IReceivedDiamond,
  IScoreOpportunity,
  IUsedDiamond,
} from '@appointment/utils/types';
import { appointmentQueryKeys } from '@appointment/utils/queryKeys';
import { appointmentClient } from '@/utils/axios-interceptor';

export const useGetPrizesList = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.PRIZES],
    queryFn: async (): Promise<Array<IPrize> | undefined> => {
      const { data } = await appointmentClient.get('/get_prizes');
      return data.filter((item: IPrize) => item.active);
    },
  });
};
export const useCollectPrize = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (prizeName: string) =>
      await appointmentClient.post(`/use_score_to_get_prize/${prizeName}`),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'جایزه با موفقیت دریافت شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.PRIZES],
        });
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.USER_INFO],
        });
      }
    },
  });
};
export const useGetUserUsedDiamonds = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.PRIZES, 'Used'],
    queryFn: async (): Promise<
      | {
          current_page: number;
          has_next: boolean;
          has_prev: boolean;
          pages: number;
          per_page: number;
          total: number;
          items: Array<IUsedDiamond>;
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get('/get_user_gotten_score');
      return data;
    },
  });
};
export const useGetReceivedPrizes = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.PRIZES, 'Received'],
    queryFn: async (): Promise<
      | {
          current_page: number;
          has_next: boolean;
          has_prev: boolean;
          pages: number;
          per_page: number;
          total: number;
          items: Array<IReceivedDiamond>;
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get('/get_user_gotten_score');
      return data;
    },
  });
};
export const useGetScoreOpportunities = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.PRIZES, 'Opportunities'],
    queryFn: async (): Promise<Array<IScoreOpportunity> | undefined> => {
      const { data } = await appointmentClient.get('/get_score_opportunities');
      return data.filter((item: IScoreOpportunity) => item.active);
    },
  });
};
