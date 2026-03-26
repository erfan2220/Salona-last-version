import axios from 'axios';
import { useMutation, useQuery } from '@tanstack/react-query';
import { appointmentQueryKeys } from '../utils/queryKeys';

export const useCheckSubscriptionUserNotification = ({
  endpoint,
  phone_number,
}: {
  endpoint?: string;
  phone_number?: string;
}) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.SUBSCRIPTION_USER_NOTIFICATION],
    queryFn: async (): Promise<
      { message: string; subscribed: boolean } | undefined
    > => {
      const { data } = await axios.post(
        'https://webpush.mysalona.ir/check_subscription',
        {
          endpoint,
          phone_number,
        },
      );
      return data;
    },
    enabled: !!endpoint && !!phone_number,
  });
};
export const useSubscribeUserNotification = () => {
  return useMutation({
    mutationFn: async (requestBody: {
      endpoint?: string;
      phone_number?: string;
    }) =>
      await axios.post('https://webpush.mysalona.ir/subscribe', requestBody),
  });
};
export const useUnSubscribeUserNotification = () => {
  return useMutation({
    mutationFn: async (requestBody: {
      endpoint?: string;
      phone_number?: string;
    }) =>
      await axios.post('https://webpush.mysalona.ir/unsubscribe', requestBody),
  });
};
