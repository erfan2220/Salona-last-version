import { appointmentRoutes } from "@/apps/appointment/routes";
import { appointmentQueryKeys } from "@/apps/appointment/utils/queryKeys";
import { ILoyaltyCard, ILoyaltyCardDTO } from "@/apps/appointment/utils/types";
import { appointmentClient } from "@/utils/axios-interceptor";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router-dom";

export const useGetAllLoyaltyCards = () => {
  const [searchParams] = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  return useQuery({
    queryKey: [appointmentQueryKeys.LOYALTY_CARDS],
    queryFn: async (): Promise<
      | {
          current_page: number;
          has_next: boolean;
          has_prev: boolean;
          pages: number;
          per_page: number;
          total: number;
          loyalty_cards: ILoyaltyCard[];
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(
        `/get_all_appointment_loyalty_cards/${page}`
      );
      return data;
    },
  });
};
export const useGetSearchedLoyaltyCards = (searchKey?: string) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.LOYALTY_CARDS, "search", searchKey],
    queryFn: async (): Promise<
      | {
          loyalty_cards: ILoyaltyCard[];
          total: number;
        }
      | undefined
    > => {
      const { data } = await appointmentClient.post(
        `/search_appointment_loyalty_card`,
        { search: searchKey }
      );
      return data;
    },
    enabled: !!searchKey,
  });
};
export const useGetLoyaltyCardById = (id?: string | number) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.LOYALTY_CARDS, "single", id],
    queryFn: async (): Promise<ILoyaltyCard | undefined> => {
      const { data } = await appointmentClient.get(
        `/get_an_appointment_loyalty_card/${id}`
      );
      return data;
    },
    enabled: !!id,
  });
};
export const useCreateLoyaltyCard = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (requestBody: ILoyaltyCardDTO) =>
      await appointmentClient.post(
        "/make_appointment_loyalty_card",
        requestBody
      ),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? "کارت وفاداری با موفقیت ساخته شد"
        );
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.LOYALTY_CARDS],
        });
        navigate(appointmentRoutes.loyaltyCards);
      }
    },
  });
};
export const useDeleteLoyaltyCard = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) =>
      await appointmentClient.delete(
        `/delete_an_appointment_loyalty_card/${id}`
      ),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? "کارت وفاداری با موفقیت حذف شد");
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.LOYALTY_CARDS],
        });
      }
    },
  });
};
export const useAddAppointmentToLoyaltyCard = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: { loyalty_card_id: number }) => {
      return await appointmentClient.put(
        "/add_appointment_to_loyalty_card",
        requestBody
      );
    },
    onSuccess: (response, variables) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? "نوبت روی کارت وفاداری با موفقیت ثبت شد"
        );
        queryClient.invalidateQueries({
          queryKey: [
            appointmentQueryKeys.LOYALTY_CARDS,
            "single",
            variables.loyalty_card_id.toString(),
          ],
        });
      }
    },
  });
};
export const useDeleteAppointmentFromLoyaltyCard = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ loyalty_card_id }: { loyalty_card_id: number }) =>
      await appointmentClient.delete(
        `/delete_appointment_from_loyalty_card/${loyalty_card_id}`
      ),
    onSuccess: (response, variables) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? "نوبت از کارت وفاداری با موفقیت حذف شد"
        );
        queryClient.invalidateQueries({
          queryKey: [
            appointmentQueryKeys.LOYALTY_CARDS,
            "single",
            variables.loyalty_card_id.toString(),
          ],
        });
      }
    },
  });
};
