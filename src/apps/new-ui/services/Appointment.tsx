import { appointmentRoutes } from "@/apps/appointment/routes";
import { useUpdateCustomer } from "@/apps/appointment/services/Customer";
import { useConfrimReservedAppointment } from "@/apps/appointment/services/ReservedAppointment";
import { appointmentQueryKeys } from "@/apps/appointment/utils/queryKeys";
import { IAppointment } from "@/apps/appointment/utils/types";
import { Alert } from "@/components/ui/alert-dialog";
import { appointmentClient } from "@/utils/axios-interceptor";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
// import appointmentSwalSucessVector from '@appointment/assets/images/appointment-swal-sucess-vector.png';
import appointmentSwalSucessVector from "@appointment/assets/images/appointment-swal-sucess-vector.png";
import toast from "react-hot-toast";

const appointmentSuccessSwal = (text: string, callback: () => void) => {
  Alert.fire({
    text,
    imageUrl: appointmentSwalSucessVector,
    imageHeight: 200,
  }).then(() => callback());
};

export const useGetAllAppointments = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.APPOINTMENT_LIST],
    queryFn: async (): Promise<
      { appointments: IAppointment[] } | undefined
    > => {
      const { data } = await appointmentClient.get("/get_all_appointments");
      // if (!data.status)
      //   throw new Error(data.message ?? 'خطا در دریافت اطلاعات');
      return data;
    },
    throwOnError: true,
    // throw new Error(message);
  });
};

export const useGetAppointmentById = (id?: string | number) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.APPOINTMENT_LIST, id],
    queryFn: async (): Promise<IAppointment | undefined> => {
      const { data } = await appointmentClient.get(
        `/get_an_appointments/${id}`,
      );
      return data;
    },
    enabled: !!id,
  });
};

export const useUpsertAppointment = () => {
  const { reserveId } = useParams();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate: updateCustomer } = useUpdateCustomer();
  const { mutate: confrimReservedAppointment } =
    useConfrimReservedAppointment();
  return useMutation({
    mutationFn: async (requestBody: IAppointment) => {
      if (requestBody.id)
        return await appointmentClient.put(
          `/update_appointments/${requestBody.id}`,
          requestBody
        );
      return await appointmentClient.post("/add_appointment", requestBody);
    },
    onSuccess: (response, data) => {
      if (response.status >= 200 && response.status < 300) {
        if (reserveId) {
          confrimReservedAppointment(+reserveId, {
            onSuccess: (response) => {
              if (response.status >= 200 && response.status < 300) {
                queryClient.invalidateQueries({
                  queryKey: [appointmentQueryKeys.RESERVE_APPOINTMENT_REQUESTS],
                });
              }
            },
          });
        }
        if (
          data.send_reminder_sms ||
          data.send_sms ||
          data.send_repair_sms ||
          data.send_sms_after_edit
        ) {
          // To reset remain sms count in main page
          queryClient.invalidateQueries({
            queryKey: [appointmentQueryKeys.USER_INFO],
          });
          queryClient.invalidateQueries({
            queryKey: [appointmentQueryKeys.SMS_TRANSACTIONS],
          });
        }
        if (response.data.exist) {
          Alert.fire({
            text: `مشترک با شماره ${data.phone_number} قبلا با نام دیگری در باشگاه مشتریان شما ثبت شده‌است. آیا میخواهید با نام ${data.name} بروزرسانی شود؟`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "بله",
            cancelButtonText: "خیر",
          }).then((result) => {
            if (result.isConfirmed) {
              updateCustomer(
                {
                  newName: data.name,
                  customerId: response.data.customer_id,
                },
                {
                  onSuccess: (response) => {
                    if (response.status >= 200 && response.status < 300) {
                      appointmentSuccessSwal(
                        response.data.message ?? "نوبت با موفقیت ثبت شد.",
                        () => {
                          queryClient.invalidateQueries({
                            queryKey: [appointmentQueryKeys.APPOINTMENT_LIST],
                          });
                          queryClient.invalidateQueries({
                            queryKey: [appointmentQueryKeys.ROSE_FULL_REPORT],
                          });
                          queryClient.invalidateQueries({
                            queryKey: [appointmentQueryKeys.CUSTOMERS],
                          });
                          navigate(appointmentRoutes.explore);
                        }
                      );
                    }
                  },
                }
              );
            } else {
              appointmentSuccessSwal(
                response.data.message ?? "نوبت با موفقیت ثبت شد.",
                () => {
                  queryClient.invalidateQueries({
                    queryKey: [appointmentQueryKeys.APPOINTMENT_LIST],
                  });
                  queryClient.invalidateQueries({
                    queryKey: [appointmentQueryKeys.ROSE_FULL_REPORT],
                  });
                  queryClient.invalidateQueries({
                    queryKey: [appointmentQueryKeys.CUSTOMERS],
                  });
                  navigate(appointmentRoutes.explore);
                }
              );
            }
          });
        } else {
          appointmentSuccessSwal(
            response.data.message ?? "نوبت با موفقیت ثبت شد.",
            () => {
              queryClient.invalidateQueries({
                queryKey: [appointmentQueryKeys.APPOINTMENT_LIST],
              });
              queryClient.invalidateQueries({
                queryKey: [appointmentQueryKeys.ROSE_FULL_REPORT],
              });
              queryClient.invalidateQueries({
                queryKey: [appointmentQueryKeys.CUSTOMERS],
              });
              navigate(appointmentRoutes.explore);
            }
          );
        }
      }
    },
  });
};


export const useDeleteAppointment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) =>
      await appointmentClient.delete(`/delete_an_appointment/${id}`),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'عملیات با موفقیت انجام شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.APPOINTMENT_LIST],
        });
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.ROSE_FULL_REPORT],
        });
      }
    },
  });
};

export const useRejectReservedAppointment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) =>
      await appointmentClient.delete(`/delete_reserved_appointments/${id}`),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'لغو نوبت رزرو شده با موفقیت انجام شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.RESERVE_APPOINTMENT_REQUESTS],
        });
      }
    },
  });
};


export const useToggleAppointment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: boolean }) => {
      if (status)
        return await appointmentClient.put(`/complete_an_appointment/${id}`);
      return await appointmentClient.put(`/incomplete_an_appointment/${id}`);
    },
    onSuccess: (response, data) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'عملیات با موفقیت انجام شد');
        queryClient.setQueriesData(
          {
            queryKey: [appointmentQueryKeys.APPOINTMENT_LIST],
          },
          (oldData?: { appointments: IAppointment[] }) => {
            const findedApt = oldData?.appointments?.find(
              (apt) => apt.id === data.id,
            );
            if (findedApt) findedApt.Done = !findedApt.Done;
            return oldData;
          },
        );
      }
    },
  });
};