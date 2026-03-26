import { toast } from "react-hot-toast";
import { appointmentClient } from "@/utils/axios-interceptor";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { appointmentRoutes } from "@appointment/routes";
import type {
  IRegisterForm,
  ILoginForm,
  IOTPForm,
} from "@appointment/utils/types";
import { useMultiAccounts } from "@appointment/hooks/useMultipleAccounts";
import ROUTES_OBJECT from "@/routes/RoutesObject";
import { AxiosError } from "axios";
import swalErrorIcon from "@/assets/images/swal-error-icon.png";
import { Alert } from "@/components/ui/alert-dialog";
import { mutationErrorHandler } from "@/utils/error-handlers";

export const useLoginUser = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (requestBody: ILoginForm) =>
      await appointmentClient.post("/login", requestBody),
    onError: (error: AxiosError) => {
      if (error.status === 404) {
        Alert.fire({
          title: "خطا",
          imageUrl: swalErrorIcon,
          imageHeight: 150,
          text:
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (error.response?.data as any)?.message ??
            "کاربر با مشخصات وارد شده یافت نشد. برای ورود به سامانه ابتدا ثبت نام نمایید",
        }).then(() => {
          navigate(ROUTES_OBJECT.register);
        });
      } else {
        mutationErrorHandler(error);
      }
    },
  });
};
export const useCheckOTP = () => {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const { addAccount } = useMultiAccounts();
  return useMutation({
    mutationFn: async (requestBody: IOTPForm) => {
      if (pathname === ROUTES_OBJECT.register) {
        return await appointmentClient.put("/confrim_user", requestBody);
      }
      return await appointmentClient.post("/check_otp", requestBody);
    },
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        addAccount(response.data.token, response.data.user);
        toast.success(
          response.data.message ?? "ورود به حساب کاربری با موفقیت انجام شد."
        );
        const { return_url } = Object.fromEntries(searchParams);
        if (return_url) {
          window.location.href = `${return_url}?auth=${response.data.token}`;
        } else {
          window.location.href = appointmentRoutes.explore;
          // navigate(ROUTES_OBJECT.explore);
        }
      }
    },
  });
};
export const useRegisterUser = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (requestBody: IRegisterForm) =>
      await appointmentClient.post("/register_user", requestBody),
    onError: (error: AxiosError) => {
      if (error.status === 409) {
        Alert.fire({
          title: "خطا",
          imageUrl: swalErrorIcon,
          imageHeight: 150,
          text:
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (error.response?.data as any)?.error ??
            "کاربر با شماره تلفن وارد شده وجود دارد. لطفا وارد شوید.",
        }).then(() => {
          navigate(ROUTES_OBJECT.home);
        });
      } else {
        mutationErrorHandler(error);
      }
    },
  });
};
export const useGenerateRegisterOTP = () => {
  return useMutation({
    mutationFn: async (requestBody: ILoginForm) =>
      await appointmentClient.post("/generate_register_otp", requestBody),
  });
};
export const useGetVersion = () =>
  useQuery({
    queryKey: ["VERSION_QUERY_KEY"],
    queryFn: async (): Promise<
      | {
          version: string;
          bugfixes?: string[];
          new_features?: [];
          server_update: boolean;
        }
      | undefined
    > => {
      const response = await appointmentClient.get("/get_version");
      return response.data;
    },
    retry: 1,
  });

// ======get questions======

export const useGetQuestions = () =>
  useQuery({
    queryKey: ["REGISTER_QUESTION"],
    queryFn: async (): Promise<
      {
        question_id: number;
        options?: string[];
        question_text: string;
      }[]
    > => {
      const response = await appointmentClient.get("/get_first_step_questions");
      return response.data.questions;
    },
  });
