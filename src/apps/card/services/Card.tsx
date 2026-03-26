import toast from 'react-hot-toast';
import { cardClient } from '@/utils/axios-interceptor';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import type {
  ICardDTO,
  ICard,
  ICardListItem,
  ICardActionBodies,
} from '@card/utils/types';
import cardRoutes from '@card/routes';
import { cardQueryKeys } from '@card/utils/queryKeys';

export const useGetUserCards = () => {
  return useQuery({
    queryKey: [cardQueryKeys.USER_CARDS],
    queryFn: async (): Promise<
      | { artist_cards: ICardListItem[]; salon_cards: ICardListItem[] }
      | undefined
    > => {
      const { data } = await cardClient.get('/user_cards');
      return data;
    },
  });
};
export const useGetACardForUser = (requestBody: ICardActionBodies) => {
  return useQuery({
    queryKey: [cardQueryKeys.SINGLE_USER_CARD, requestBody],
    queryFn: async (): Promise<ICard | undefined> => {
      const { data } = await cardClient.post(
        '/get_a_card_for_user',
        requestBody,
      );
      return data.card_details;
    },
    enabled: !!requestBody.card_id,
  });
};
export const useGetAdminCardInfo = (requestBody: ICardActionBodies) => {
  return useQuery({
    queryKey: [cardQueryKeys.ADMIN_CARD, requestBody],
    queryFn: async (): Promise<
      | {
          'This month visits': number;
          'This week visits': number;
          'Today visits': number;
          qr_code_path: number;
          remaining_days: number;
          short_link: number;
          card_activity: boolean;
        }
      | undefined
    > => {
      const { data } = await cardClient.post('/admin_card', requestBody);
      return data;
    },
    enabled: !!requestBody.card_id,
  });
};
export const useGetACard = (requestBody: ICardActionBodies) => {
  return useQuery({
    queryKey: [cardQueryKeys.SINGLE_CARD, requestBody],
    queryFn: async (): Promise<ICard | undefined> => {
      const { data } = await cardClient.get(
        `/get_a_card/${requestBody.artist_or_salon}/${requestBody.card_id}`,
        {
          headers: {
            hideSwal: true,
          },
        },
      );
      // I'm really sorry for this hardcode
      // But I have to do this :( It's not on front-end :(
      if (data.card_details) {
        if (data.card_details.id === 238) {
          // Her boyfriend said that we must hide her mobile :|||||||||||||||
          data.card_details.mobile = '';
        }
        if (data.card_details.id === 153) {
          data.card_details.name = 'راحله قدیمی';
        }
      }
      return data.card_details;
    },
    enabled: !!requestBody.card_id,
  });
};
export const useRegisterArtistCard = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (requestBody: ICardDTO) => {
      const bodyFormData = new FormData();
      Object.entries(requestBody).forEach(([key, value]) => {
        bodyFormData.append(key, value ?? '');
      });
      return await cardClient.post('/register_card_artist', bodyFormData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    },
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        queryClient.invalidateQueries({
          queryKey: [cardQueryKeys.USER_CARDS],
        });
        toast.success(response.data.message ?? 'کارت با موفقیت ذخیره شد');
        navigate(cardRoutes.dashboard);
      }
    },
  });
};
export const useRegisterSalonCard = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (requestBody: ICardDTO) => {
      const bodyFormData = new FormData();
      Object.entries(requestBody).forEach(([key, value]) => {
        bodyFormData.append(key, value ?? '');
      });
      return await cardClient.post('/register_card_salon', bodyFormData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    },
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        queryClient.invalidateQueries({
          queryKey: [cardQueryKeys.USER_CARDS],
        });
        toast.success(response.data.message ?? 'کارت با موفقیت ذخیره شد');
        navigate(cardRoutes.dashboard);
      }
    },
  });
};
export const useEditCard = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async ({
      requestBody,
      actions: { card_id, artist_or_salon },
    }: {
      requestBody: ICardDTO;
      actions: ICardActionBodies;
    }) => {
      const bodyFormData = new FormData();
      bodyFormData.append('card_id', card_id ? card_id.toString() : '');
      bodyFormData.append('artist_or_salon', artist_or_salon ?? '');
      Object.entries(requestBody).forEach(([key, value]) => {
        bodyFormData.append(key, value ?? '');
      });
      return await cardClient.put('/edit_card', bodyFormData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    },
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'کارت با موفقیت بروزرسانی شد');
        navigate(cardRoutes.dashboard);
      }
    },
  });
};
export const useToggleActivationCard = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      status,
      requestBody,
    }: {
      status: boolean;
      requestBody: ICardActionBodies;
    }) => {
      if (status) {
        return await cardClient.put('/active_a_card', requestBody);
      } else {
        return await cardClient.put('/deactive_a_card', requestBody);
      }
    },
    onSuccess: (response, variables) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'کارت با موفقیت بروز رسانی شد');
        queryClient.setQueriesData(
          {
            queryKey: [cardQueryKeys.ADMIN_CARD, variables.requestBody],
          },
          (oldData?: { card_activity: boolean }) => {
            if (oldData) oldData.card_activity = !oldData.card_activity;
            return oldData;
          },
        );
      }
    },
  });
};
