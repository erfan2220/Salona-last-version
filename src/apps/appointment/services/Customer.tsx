import { toast } from 'react-hot-toast';
import { appointmentClient } from '@/utils/axios-interceptor';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { appointmentRoutes } from '@appointment/routes';
import { Alert } from '@/components/ui/alert-dialog';
import smsSwalVector from '@appointment/assets/images/sms-swal-vector.png';
import type {
  ICustomer,
  IGroupDiscount,
  ILoyaltySMS,
  IReservedAppointment,
} from '@appointment/utils/types';
import { appointmentQueryKeys } from '../utils/queryKeys';

export const useGetAllCustomers = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.CUSTOMERS],
    queryFn: async (): Promise<{ customers: ICustomer[] } | undefined> => {
      const { data } = await appointmentClient.get('/get_all_customers');
      return data;
    },
  });
};
export const useAddCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (customers: ICustomer[]) =>
      await appointmentClient.post('/add_customers_as_a_list', {
        customers,
      }),
    onSuccess: (response, payload) => {
      if (response.status >= 200 && response.status < 300) {
        if (payload.length === 1) {
          if (response.data?.errors?.length) {
            Alert.fire({
              icon: 'error',
              title: 'خطا',
              text: response.data?.errors[0]?.error,
            });
          } else {
            toast.success(response.data.message ?? 'مشتری با موفقیت اضافه شد');
          }
        } else {
          Alert.fire({
            html: `<p class="font-bold text-xl mb-2">نتیجه ثبت مشتریان</p>
            <p>تعداد <b>${response.data.added_customers?.length}</b> از <b>${
              response.data.added_customers?.length +
              response.data.errors?.length
            }</b> مشتری ثبت گردید.</p>
            ${
              response.data.errors?.length > 0
                ? `<p class="font-bold text-red-500 mt-3 pt-2 border-t border-gray-400">خطا ها</p>
            <ul class="list-disc pr-3 space-y-2">
            ${response.data.errors
              ?.map(
                (error: { error: string; phone_number: string }) =>
                  `<li class="text-right text-base">${error.phone_number} (${error.error})</li>`,
              )
              .join('')}
            </ul>`
                : ''
            }`,
          });
        }
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.CUSTOMERS],
        });
      }
    },
  });
};
export const useUpdateCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      customerId,
      newName,
    }: {
      customerId: number;
      newName: string;
    }) => {
      return await appointmentClient.put(
        `/update_customer/${customerId}/${newName}`,
      );
    },
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? 'اطلاعات مشتری با موفقیت بروزرسانی شد',
        );
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.CUSTOMERS],
        });
      }
    },
  });
};
export const useDeleteCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) =>
      await appointmentClient.delete(`/delete_customer/${id}`),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'حذف مشتری با موفقیت انجام شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.CUSTOMERS],
        });
      }
    },
  });
};
export const useSendGroupDiscountToCustomers = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: IGroupDiscount) =>
      await appointmentClient.post('/send_bonus_sms_to_customers', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.USER_INFO],
        });
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.SMS_TRANSACTIONS],
        });
        Alert.fire({
          imageUrl: smsSwalVector,
          imageHeight: 150,
          text:
            response.data.message ??
            'ارسال پیامک تخفیف گروهی با موفقیت انجام شد.',
        }).then(() => {
          navigate(appointmentRoutes.explore);
        });
      }
    },
  });
};
export const useSendLoyaltySMSToCustomers = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: ILoyaltySMS) =>
      await appointmentClient.post('/send_loyalty_sms', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.USER_INFO],
        });
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.SMS_TRANSACTIONS],
        });
        Alert.fire({
          imageUrl: smsSwalVector,
          imageHeight: 150,
          text:
            response.data.message ?? 'ارسال پیامک وفاداری با موفقیت انجام شد.',
        }).then(() => {
          navigate(appointmentRoutes.explore);
        });
      }
    },
  });
};
export const useCompleteCustomerInfo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      customerId,
      date_of_birth,
      description,
    }: {
      customerId: number;
      date_of_birth: string;
      description: string;
    }) => {
      return await appointmentClient.put(
        `/complete_update_customer/${customerId}`,
        {
          date_of_birth,
          description,
        },
      );
    },
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? 'اطلاعات مشتری با موفقیت بروزرسانی شد',
        );
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.CUSTOMERS],
        });
      }
    },
  });
};
export const useGetCustomerAppointments = (phone_number?: string) => {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page') ?? '1';
  return useQuery({
    queryKey: [appointmentQueryKeys.CUSTOMERS_APPOINTMENT, phone_number, page],
    queryFn: async (): Promise<
      | {
          current_page: number;
          has_next: boolean;
          has_prev: boolean;
          pages: number;
          per_page: number;
          total: number;
          appointments: IReservedAppointment[];
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(
        `/get_appointments_for_customers/${phone_number}/${page}`,
      );
      return data;
    },
    enabled: !!phone_number,
  });
};
