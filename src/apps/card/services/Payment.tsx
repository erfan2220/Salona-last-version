import toast from 'react-hot-toast';
import { Alert } from '@/components/ui/alert-dialog';
import { cardClient } from '@/utils/axios-interceptor';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import type { IProduct, ITransaction } from '@card/utils/types';
import cardRoutes from '@card/routes';
import { cardQueryKeys } from '@card/utils/queryKeys';

export const useGetAllProducts = () => {
  return useQuery({
    queryKey: [cardQueryKeys.PRODUCTS],
    queryFn: async (): Promise<IProduct[] | undefined> => {
      const { data } = await cardClient.get('/get_all_products');
      return data.message;
    },
  });
};
export const useGetAllTransactions = () => {
  return useQuery({
    queryKey: [cardQueryKeys.TRANSACTIONS],
    queryFn: async (): Promise<
      { transactions: ITransaction[] } | undefined
    > => {
      const { data } = await cardClient.get('/transactions');
      return data;
    },
  });
};
export const useCheckDiscountCode = () => {
  return useMutation({
    mutationFn: async ({
      product_id,
      discount_code,
    }: {
      product_id: number;
      discount_code: string;
    }) => {
      const { data } = await cardClient.get(
        `/check_discount_code/${product_id}/${discount_code}`,
      );
      return data;
    },
  });
};
export const useBuySubscription = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (requestBody: {
      card_id: number | string;
      artist_or_salon: 'artist' | 'salon';
      product_id: number;
      discount_code: string;
    }) => await cardClient.post('/payment', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        if (response.data.message) {
          // I'm sorry but they sent a message for me in both purpose
          // I had to write this shit code :(
          if (response.data.message.includes('https://')) {
            window.location.href = response.data.message;
          } else {
            Alert.fire({
              icon: 'success',
              text: response.data.message,
            }).then(() => {
              navigate(cardRoutes.dashboard);
            });
          }
        } else {
          toast.error(
            'لینک اتصال به درگاه پرداخت نامعتبر است، لطفا مجددا تلاش نمایید.',
          );
        }
      }
    },
  });
};
export const useVerifyPayment = () => {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const Authority = searchParams.get('Authority') ?? '';
  const Status = searchParams.get('Status') ?? '';
  return useQuery({
    queryKey: [cardQueryKeys.VERIFY_PAYMENT, Authority],
    queryFn: async (): Promise<
      | {
          message: string;
          tracking_code: number;
        }
      | undefined
    > => {
      const { data } = await cardClient.post(
        `/verify${pathname}`,
        {
          Authority,
          Status,
        },
        { headers: { hideSwal: true } },
      );
      return data;
    },
  });
};
