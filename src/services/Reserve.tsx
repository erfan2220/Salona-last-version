import { Alert } from '@/components/ui/alert-dialog';
import { toast } from 'react-hot-toast';
import { appointmentClient } from '@/utils/axios-interceptor';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import type { ILoginForm } from '@appointment/utils/types';
import appointmentSwalSucessVector from '@appointment/assets/images/appointment-swal-sucess-vector.png';

export const useLoginEndUserOverCard = () => {
  const { artistMobile } = useParams();
  return useMutation({
    mutationFn: async (requestBody: ILoginForm) =>
      await appointmentClient.post(
        `/login_end_user_over_visit_card/${artistMobile}`,
        requestBody,
      ),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ??
            'کد احراز هویت به شماره موبایل شما ارسال شد.',
        );
      }
    },
  });
};
export const useCheckOTPOverCard = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnUrl = searchParams.get('returnUrl');
  return useMutation({
    mutationFn: async (requestBody: {
      phone_number: string;
      name: string;
      description: string;
      service: string;
      otp_code: string;
      artist_id: number;
    }) =>
      await appointmentClient.post('/check_otp_over_visit_card', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        Alert.fire({
          text: response.data.message ?? 'درخواست رزرو نوبت با موفقیت ثبت شد.',
          imageUrl: appointmentSwalSucessVector,
          imageHeight: 200,
        }).then(() => {
          // RETURNING TO THE CARD
          // IDK why returnUrl??-1 does not work here !!!
          if (returnUrl) navigate(returnUrl);
          else navigate(-1);
        });
      }
    },
  });
};
