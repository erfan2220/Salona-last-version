import { appointmentRoutes } from "@/apps/appointment/routes";
import { appointmentQueryKeys } from "@/apps/appointment/utils/queryKeys";
import { IProduct, ITransaction } from "@/apps/appointment/utils/types";
import { Alert } from "@/components/ui/alert-dialog";
import { appointmentClient } from "@/utils/axios-interceptor";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

export const useGetAllProducts = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.PRODUCTS],
    queryFn: async (): Promise<IProduct[] | undefined> => {
      const { data } = await appointmentClient.get<
        { message: IProduct[]; priority: number[] } | undefined
      >("/get_all_products");
      return data?.message
        ?.filter((p) => p.enabled)
        .sort(
          (a, b) => data.priority.indexOf(a.id) - data.priority.indexOf(b.id)
        );
    },
  });
};

export const useGetAllTransactions = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.TRANSACTIONS],
    queryFn: async (): Promise<
      { transactions: ITransaction[] } | undefined
    > => {
      const { data } = await appointmentClient.get("/transactions");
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
      const { data } = await appointmentClient.get(
        `/check_discount_code/${product_id}/${discount_code}`
      );
      return data;
    },
  });
};
export const useBuySubscription = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: {
      product_id: number;
      discount_code: string;
    }) => await appointmentClient.post("/payment", requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        if (response.data.message) {
          queryClient.invalidateQueries({
            queryKey: [appointmentQueryKeys.USER_INFO],
          });
          // I'm sorry but they sent a message for me in both purpose
          // I had to write this shit code :(
          if (response.data.message.includes("https://")) {
            window.location.href = response.data.message;
          } else {
            Alert.fire({
              icon: "success",
              text: response.data.message,
            }).then(() => {
              navigate(appointmentRoutes.explore);
            });
          }
        } else {
          toast.error(
            "لینک اتصال به درگاه پرداخت نامعتبر است، لطفا مجددا تلاش نمایید."
          );
        }
      }
    },
  });
};
export const useVerifyPayment = () => {
  const { pathname } = useLocation();
  const params = pathname.replace("/verify-payment/", "");
  const [searchParams] = useSearchParams();
  const Authority = searchParams.get("Authority") ?? "";
  const Status = searchParams.get("Status") ?? "";
  return useQuery({
    queryKey: [appointmentQueryKeys.VERIFY_PAYMENT, Authority],
    queryFn: async (): Promise<
      | {
          message: string;
          tracking_code: number;
        }
      | undefined
    > => {
      const { data } = await appointmentClient.post(
        `/verify/${params}`,
        {
          Authority,
          Status,
        },
        { headers: { hideSwal: true } }
      );
      return data;
    },
  });
};
