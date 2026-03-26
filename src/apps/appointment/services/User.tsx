import { toast } from 'react-hot-toast';
import { appointmentClient } from '@/utils/axios-interceptor';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { IUser, IUserAbility } from '@appointment/utils/types';
import { appointmentQueryKeys } from '../utils/queryKeys';
import { AbilityActionEnum } from '../utils/enums';

export const useGetUserInfo = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.USER_INFO],
    queryFn: async (): Promise<
      | {
          current_user: IUser;
          user_abilities_list: IUserAbility[];
          userAccesses: Record<AbilityActionEnum, boolean>;
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get('/get_user_info');
      const copy = { ...data };
      const accessObject: Record<AbilityActionEnum, boolean> = {
        [AbilityActionEnum.REPAIR_REMINDER]: false,
        [AbilityActionEnum.LOYALTY_SERVICE]: false,
        [AbilityActionEnum.SURVEY_SERVICE]: false,
        [AbilityActionEnum.ACCOUNTANT_SERVICE]: false,
      };
      copy.user_abilities_list?.forEach((ab: IUserAbility) => {
        accessObject[ab.ability_action] = ab.remaining_time !== 'Expired';
      });
      copy.userAccesses = accessObject;
      return copy;
    },
  });
};
export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: {
      name: string;
      businesscard_link: string;
      phone_number: string;
    }) => await appointmentClient.put('/edit_user', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? 'پروفایل با موفقیت به روز رسانی شد',
        );
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.USER_INFO],
        });
      }
    },
  });
};
export const useUploadProfilePicture = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (file: File) => {
      const bodyFormData = new FormData();
      if (file) bodyFormData.append('profile_picture', file);
      return await appointmentClient.post(
        '/upload_profile_picture',
        bodyFormData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    },
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? 'تصویر پروفایل با موفقیت به روز رسانی شد',
        );
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.USER_INFO],
        });
      }
    },
  });
};
export const useDeleteProfilePicture = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () =>
      await appointmentClient.delete(`/delete_profile_picture`),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? 'تصویر پروفایل با موفقیت حذف گردید',
        );
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.USER_INFO],
        });
      }
    },
  });
};
export const useGetUserRepairs = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.USER_REPAIRS],
    queryFn: async (): Promise<IUser | undefined> => {
      const { data } = await appointmentClient.get('/get_user_repairs');
      return data;
    },
  });
};
