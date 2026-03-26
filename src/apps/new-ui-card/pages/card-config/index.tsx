import { useForm } from "react-hook-form";
import { Link, useMatch, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { ICardDTO } from "@card/utils/types";
import Step1SelectCard from "./step1-selectCard";
import Step2Fields from "./step2-fields";
import Step3Result from "./step3-result";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  useEditCard,
  useGetACardForUser,
  useRegisterArtistCard,
  useRegisterSalonCard,
} from "@card/services/Card";
import { MoveLeft } from "lucide-react";
import { PageLoading } from "@/components/PageLoading";
import cardRoutes from "@card/routes";
import { Stepper2 } from "@/components/ui/stepper2";

const initialCard = {
  profile_photo: "",
  profile_banner: "",
  phone: "",
  address: "",
  introduction: "",
  telegram: "",
  whatsapp: "",
  instagram: "",
  latitude: 35.690625,
  longitude: 51.39267,
  bank_card_number: "",
  type: 0,
  city: "",
  province: "",
  physycal_card_type: "",
};

const steps = [
  {
    id: 1,
    title: "انتخاب طرح",
  },
  {
    id: 2,
    title: "اطلاعات",
  },
  {
    id: 3,
    title: "تأیید نهایی",
  },
];

const CardConfig = () => {
  const { cardId = "" } = useParams();
  const artistMatch = useMatch(cardRoutes.card_config_artist);
  const artistConfigMatch = useMatch(cardRoutes.card_config_artist_cardId);
  const isArtistMode = useMemo(
    () => !!artistMatch || !!artistConfigMatch,
    [artistMatch, artistConfigMatch]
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
        artist_or_salon: isArtistMode ? "artist" : "salon",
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
      artist_or_salon: isArtistMode ? "artist" : "salon",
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
        type={watch("type")}
        selectCardType={(cardId: number) => setValue("type", cardId)}
      />
    ),
    2: (
      <Step2Fields isArtistMode={isArtistMode} useFormValues={useFormValues} />
    ),
    3: <Step3Result isArtistMode={isArtistMode} data={getValues()} />,
  };
  const onNextHandler = handleSubmit((data) => {
    if (currentStep === 1 && !data.type)
      return toast.error("انتخاب یکی از تم‌ها جهت ادامه الزامی میباشد.");
    setCurrentStep((prev) => prev + 1);
  });
  // ============================================
  return (
    <div className="min-h-screen max-w-3xl mx-auto flex flex-col p-5 lg:p-10 pb-16">
      <PageLoading show={Boolean(cardId) && currentCardDataLoading} />
      <Stepper2
        steps={steps}
        currentStep={currentStep}
        chageCurrentStep={cardId ? setCurrentStep : undefined}
      />
      {contents[currentStep]}
      <div className="fixed bottom-2 right-0 w-full flex items-center justify-center z-50">
        <div className="flex w-full items-center justify-between gap-3  max-w-3xl  p-3 ">
          {currentStep !== 1 ? (
            <Link to={cardRoutes.dashboard} className="w-1/3">
              <button className="w-full py-3 bg-white border-2 border-[#C73A3A] text-lg text-[#C73A3A] rounded-full font-semibold">
                انصراف
              </button>
            </Link>
          ) : (
            // <button
            //   onClick={() => setCurrentStep((prev) => prev - 1)}
            //   className="w-1/3 py-3 bg-white border-2 border-[#C73A3A] text-lg text-[#C73A3A] rounded-full font-semibold"
            // >
            //    قبلی
            // </button>
            <Link to={cardRoutes.dashboard} className="w-1/3">
              <button className="w-full py-3 bg-white border-2 border-[#C73A3A] text-lg text-[#C73A3A] rounded-full font-semibold">
                انصراف
              </button>
            </Link>
          )}
          {currentStep === steps.length ? (
            cardId ? (
              <Button
                size="lg"
                className={`w-2/3 py-3 flex gap-2 items-center h-12 justify-center text-lg rounded-full bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white font-semibold `}
                onClick={editCardHandler}
                isLoading={editCardPending}
              >
                بروز رسانی کارت
              </Button>
            ) : (
              <Button
                size="lg"
                className={`w-2/3 py-3 flex gap-2 items-center h-12 justify-center text-lg rounded-full bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white font-semibold `}
                onClick={registerCardHandler}
                isLoading={
                  registerArtistCardPending || registerSalonCardPending
                }
              >
                ثبت نهایی
              </Button>
            )
          ) : (
            <button
              onClick={onNextHandler}
              className={`w-2/3 py-3 flex gap-2 items-center justify-center text-lg rounded-full bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white font-semibold `}
            >
              {currentStep === 1 ? "مرحله بعدی" : "پیش‌نمایش کارت"}
              <MoveLeft />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardConfig;
