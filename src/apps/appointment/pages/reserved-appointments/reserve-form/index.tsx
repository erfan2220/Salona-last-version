import { useState } from 'react';
import FormComponent from './+components/FormComponent';
import OTPForm from '@/components/OTPForm';
import {
  useCheckOTPOverCard,
  useLoginEndUserOverCard,
} from '@/services/Reserve';
import { useSearchParams } from 'react-router-dom';
import { IReserveAppointmentDTO } from '@/apps/appointment/utils/types';
import reserve from '@appointment/assets/images/reserve.svg';

const ReserveAppointmentForm = () => {
  const [searchParams] = useSearchParams();
  const {
    mutate: loginEndUserOverCard,
    isPending: loginEndUserOverCardPending,
  } = useLoginEndUserOverCard();
  const { mutate: checkOTPOverCard, isPending: checkOTPOverCardPending } =
    useCheckOTPOverCard();
  const [formData, setFormData] = useState<IReserveAppointmentDTO>({
    name: '',
    description: '',
    service: '',
    artist_id: 0,
  });
  const mobile = searchParams.get('mobile');

  return (
    <div className="min-h-screen">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-32 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          فرم درخواست رزرو نوبت
        </p>
      </div>
      <div className="max-w-[768px] mx-auto p-3 sm:p-5 space-y-3">
        <img
          src={reserve}
          className="w-52 lg:w-64 h-auto mx-auto -translate-y-14 -mb-14"
        />
        <div className="relative flex-1 max-w-3xl mx-auto flex flex-col items-center justify-center text-center">
          {mobile ? (
            <OTPForm
              onResend={loginEndUserOverCard}
              isResendLoading={loginEndUserOverCardPending}
              onConfirm={(data) =>
                checkOTPOverCard({
                  otp_code: data.otp_code,
                  phone_number: data.phone_number,
                  name: formData.name,
                  description: formData.description,
                  service: formData.service,
                  artist_id: formData.artist_id,
                })
              }
              isConfirmLoading={checkOTPOverCardPending}
            />
          ) : (
            <FormComponent onFormSubmit={setFormData} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ReserveAppointmentForm;
