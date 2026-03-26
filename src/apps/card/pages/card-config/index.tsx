import { useForm } from 'react-hook-form';
import { Link, useMatch, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import type { ICardDTO } from '@card/utils/types';
import Step1SelectCard from './step1-selectCard';
import Step2Fields from './step2-fields';
import Step3Result from './step3-result';
import { Stepper } from '@/components/ui/stepper';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  useEditCard,
  useGetACardForUser,
  useRegisterArtistCard,
  useRegisterSalonCard,
} from '@card/services/Card';
import { ArrowRightCircleIcon } from 'lucide-react';
import { PageLoading } from '@/components/PageLoading';
import cardRoutes from '@card/routes';

const initialCard = {
  profile_photo: '',
  profile_banner: '',
  phone: '',
  address: '',
  introduction: '',
  telegram: '',
  whatsapp: '',
  instagram: '',
  latitude: 35.690625,
  longitude: 51.39267,
  bank_card_number: '',
  type: 0,
  city: '',
  province: '',
  physycal_card_type: '',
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

const CardConfig = () => {
  const { cardId = '' } = useParams();
  const artistMatch = useMatch(cardRoutes.card_config_artist);
  const artistConfigMatch = useMatch(cardRoutes.card_config_artist_cardId);
  const isArtistMode = useMemo(
    () => !!artistMatch || !!artistConfigMatch,
    [artistMatch, artistConfigMatch],
  );
  const useFormValues = useForm<ICardDTO>({
    defaultValues: initialCard,
  });
  const { watch, getValues, setValue, handleSubmit, reset } = useFormValues;
  const [currentStep, setCurrentStep] = useState(1);
  // ============================================
  // =========== CREATE OR UPDATE ===============
  // ============================================
  const { mutate: registerSalonCard, isPending: registerSalonCardPending } =
    useRegisterSalonCard();
  const { mutate: registerArtistCard, isPending: registerArtistCardPending } =
    useRegisterArtistCard();
  const registerCardHandler = handleSubmit((data) => {
    if (isArtistMode) {
      registerArtistCard(data);
    } else {
      registerSalonCard(data);
    }
  });
  const { mutate: editCard, isPending: editCardPending } = useEditCard();
  const editCardHandler = handleSubmit((data) => {
    editCard({
      actions: {
        card_id: cardId,
        artist_or_salon: isArtistMode ? 'artist' : 'salon',
      },
      requestBody: data,
    });
  });
  // ============================================
  // ================= EDIT =====================
  // ============================================
  const { data: currentCardData, isLoading: currentCardDataLoading } =
    useGetACardForUser({
      card_id: +cardId,
      artist_or_salon: isArtistMode ? 'artist' : 'salon',
    });
  useEffect(() => {
    if (currentCardData) {
      reset({
        ...initialCard,
        phone: currentCardData.phone,
        address: currentCardData.address,
        introduction: currentCardData.introduction,
        telegram: currentCardData.telegram,
        whatsapp: currentCardData.whatsapp,
        instagram: currentCardData.instagram,
        latitude: currentCardData.latitude,
        longitude: currentCardData.longitude,
        bank_card_number: currentCardData.bank_card_number,
        type: currentCardData.type,
        city: currentCardData.city,
        province: currentCardData.province,
        physycal_card_type: currentCardData.physycal_card_type,
        name_work: currentCardData.name_work,
        name_admin: currentCardData.name_admin,
        name: currentCardData.name,
        profile_photo: currentCardData.profile_photo,
        profile_banner: currentCardData.profile_banner,
      });
    }
  }, [currentCardData]);
  // ============================================
  const contents: { [key: number]: React.ReactNode } = {
    1: (
      <Step1SelectCard
        isArtistMode={isArtistMode}
        type={watch('type')}
        selectCardType={(cardId: number) => setValue('type', cardId)}
      />
    ),
    2: (
      <Step2Fields isArtistMode={isArtistMode} useFormValues={useFormValues} />
    ),
    3: <Step3Result isArtistMode={isArtistMode} data={getValues()} />,
  };
  const onNextHandler = handleSubmit((data) => {
    if (currentStep === 1 && !data.type)
      return toast.error('انتخاب یکی از تم‌ها جهت ادامه الزامی میباشد.');
    setCurrentStep((prev) => prev + 1);
  });
  // ============================================
  return (
    <div className="min-h-screen flex flex-col p-5 lg:p-10 pb-16">
      <PageLoading show={Boolean(cardId) && currentCardDataLoading} />
      <Stepper
        steps={steps}
        currentStep={currentStep}
        chageCurrentStep={cardId ? setCurrentStep : undefined}
      />
      {contents[currentStep]}
      <div className="fixed bottom-[84px] right-0 w-full flex items-center justify-center z-50">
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
            <Link to={cardRoutes.dashboard}>
              <Button size="lg" variant="outline">
                لغو
              </Button>
            </Link>
          )}
          {currentStep === steps.length ? (
            cardId ? (
              <Button
                size="lg"
                onClick={editCardHandler}
                isLoading={editCardPending}
              >
                بروز رسانی کارت
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={registerCardHandler}
                isLoading={
                  registerArtistCardPending || registerSalonCardPending
                }
              >
                ثبت نهایی
              </Button>
            )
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

export default CardConfig;
