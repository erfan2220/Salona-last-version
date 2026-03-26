import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Step1SelectCard from './step1-selectCard';
import Step2Fields from './step2-fields';
import Step3Result from './step3-result';
import { Stepper } from '@/components/ui/stepper';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { ArrowRightCircleIcon } from 'lucide-react';
import { ILoyaltyCardDTO } from '@/apps/appointment/utils/types';
import { useCreateLoyaltyCard } from '@/apps/appointment/services/LoyaltyCard';
import { appointmentRoutes } from '@/apps/appointment/routes';

const initialLoyaltyCard: ILoyaltyCardDTO = {
  card_type: 0,
  customer_id: '',
  predicted_number_of_visits: 10,
  primary_number_of_visits: 0,
  description_of_discount: '',
  extera_description: '',
};
const steps = [
  {
    title: 'گام اول',
    description: 'انتخاب تم',
  },
  {
    title: 'گام دوم',
    description: 'اطلاعات',
  },
  {
    title: 'گام سوم',
    description: 'تایید نهایی',
  },
];

const LoyaltyCardConfig = () => {
  const [selectedCustomerName, setSelectedCustomerName] = useState('');
  const useFormValues = useForm({
    defaultValues: initialLoyaltyCard,
  });
  const { watch, getValues, setValue, handleSubmit } = useFormValues;
  const [currentStep, setCurrentStep] = useState(1);
  // ============================================
  // =========== CREATE OR UPDATE ===============
  // ============================================
  const { mutate: createLoyaltyCard, isPending: createLoyaltyCardIsPending } =
    useCreateLoyaltyCard();
  const createLoyaltyCardHandler = handleSubmit((data) =>
    createLoyaltyCard(data),
  );
  // ============================================
  const contents: { [key: number]: React.ReactNode } = {
    1: (
      <Step1SelectCard
        type={watch('card_type')}
        selectCardType={(cardId: number) => setValue('card_type', cardId)}
      />
    ),
    2: (
      <Step2Fields
        useFormValues={useFormValues}
        selectedCustomerName={selectedCustomerName}
        setSelectedCustomerName={setSelectedCustomerName}
      />
    ),
    3: (
      <Step3Result
        selectedCustomerName={selectedCustomerName}
        data={getValues()}
      />
    ),
  };
  const onNextHandler = handleSubmit((data) => {
    if (currentStep === 1 && !data.card_type)
      return toast.error('انتخاب یکی از تم‌ها جهت ادامه الزامی میباشد.');
    if (currentStep === 2 && !data.customer_id)
      return toast.error('انتخاب یک مشتری برای کارت جهت ادامه الزامی میباشد.');
    setCurrentStep((prev) => prev + 1);
  });
  // ============================================
  return (
    <div className="min-h-screen flex flex-col p-5 lg:p-10 pb-16">
      <Stepper steps={steps} currentStep={currentStep} />
      {contents[currentStep]}
      <div className="fixed bottom-0 right-0 p-2 w-full flex items-center justify-center z-50">
        <div className="flex items-center justify-between gap-3 w-full max-w-3xl bg-white p-3 rounded-md shadow-md border-t">
          {currentStep !== 1 ? (
            <Button
              onClick={() => setCurrentStep((prev) => prev - 1)}
              variant="outline"
              size="lg"
            >
              <ArrowRightCircleIcon /> قبلی
            </Button>
          ) : (
            <Link to={appointmentRoutes.loyaltyCards}>
              <Button size="lg" variant="outline">
                لغو
              </Button>
            </Link>
          )}
          {currentStep === steps.length ? (
            <Button
              size="lg"
              onClick={createLoyaltyCardHandler}
              isLoading={createLoyaltyCardIsPending}
            >
              ثبت نهایی
            </Button>
          ) : (
            <Button onClick={onNextHandler} size="lg">
              {currentStep === 1 ? 'مرحله بعدی' : 'پیش‌نمایش کارت'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoyaltyCardConfig;
