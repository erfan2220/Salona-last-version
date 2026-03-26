import { appointmentQueryKeys } from "@/apps/appointment/utils/queryKeys";
import {
  ICustomer,
  INewCustomer,
  IReservedAppointment,
} from "@/apps/appointment/utils/types";
import { appointmentClient } from "@/utils/axios-interceptor";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

export const useGetAllCustomers = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.CUSTOMERS],
    queryFn: async (): Promise<{ customers: ICustomer[] } | undefined> => {
      const { data } = await appointmentClient.get("/get_all_customers");
      return data;
    },
  });
};

export const useGetCustomerAppointments = (phone_number?: string) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.CUSTOMERS_APPOINTMENT, phone_number],
    queryFn: async (): Promise<IReservedAppointment[] | undefined> => {
      if (!phone_number) return;

      let page = 1;
      let allAppointments: IReservedAppointment[] = [];
      let hasNext = true;

      while (hasNext) {
        const { data } = await appointmentClient.get(
          `/get_appointments_for_customers/${phone_number}/${page}`
        );

        allAppointments = [...allAppointments, ...data.appointments];
        hasNext = data.has_next;
        page++;
      }

      return allAppointments;
    },
    enabled: !!phone_number,
  });
};

export const useAddSingleCustomer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (customer: INewCustomer) =>
      await appointmentClient.post("/add_customer", customer),
    // mutationFn: async (formData: FormData) =>
    //   await appointmentClient.post("/add_customer", formData, {
    //     headers: {
    //       "Content-Type": "multipart/form-data",
    //     },
    //   }),

    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        const data = response.data;

        if (data?.errors?.length) {
          Swal.fire({
            icon: "error",
            title: "خطا",
            text: data.errors[0]?.error,
          });
        } else {
          Swal.fire({
            icon: "success",
            title: "",
            text: data.message ?? "مشتری با موفقیت اضافه شد",
          });
          // toast.success(data.message ?? "مشتری با موفقیت اضافه شد");
        }

        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.ADD_SINGLE_CUSTOMERS],
        });
      }
    },

    onError: (error: AxiosError<{ message: string }>) => {
      const message =
        error.response?.data?.message ?? "مشکلی پیش آمد، دوباره تلاش کنید";

      if (error.response?.status === 400) {
        Swal.fire({
          icon: "error",
          title: "خطا",
          text: message,
        });
      } else if (error.response?.status === 409) {
        Swal.fire({
          icon: "error",
          title: "خطا",
          text: "شماره تلفن قبلا ثبت شده است",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "خطا",
          text: message,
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
        }
      );
    },
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? "اطلاعات مشتری با موفقیت بروزرسانی شد"
        );
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.CUSTOMERS],
        });
      }
    },
  });
};
