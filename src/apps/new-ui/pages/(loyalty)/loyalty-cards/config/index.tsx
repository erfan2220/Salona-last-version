import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import Step1SelectCard from "./step1-selectCard";
import Step2Fields from "./step2-fields";
import Step3Result from "./step3-result";
import { useState } from "react";
import toast from "react-hot-toast";
import { ArrowRightCircleIcon } from "lucide-react";
import { ILoyaltyCardDTO } from "@/apps/appointment/utils/types";
import { useCreateLoyaltyCard } from "@/apps/appointment/services/LoyaltyCard";
import { appointmentRoutes } from "@/apps/appointment/routes";
import { Stepper2 } from "@/components/ui/stepper2";
import { MoveLeft } from "lucide-react";

const initialLoyaltyCard: ILoyaltyCardDTO = {
  card_type: 0,
  customer_id: 0,
  predicted_number_of_visits: 10,
  primary_number_of_visits: 0,
  description_of_discount: "",
  extera_description: "",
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
    title: "تایید نهایی",
  },
];

const LoyaltyCardConfig = () => {
  const [selectedCustomerName, setSelectedCustomerName] = useState("");
  const [selectedCustomerPhone, setSelectedCustomerPhone] = useState("");
  const [selectedCustomerID, setSelectedCustomerID] = useState(0);
  const useFormValues = useForm({
    defaultValues: initialLoyaltyCard,
  });
  const { watch, getValues, setValue, handleSubmit } = useFormValues;
  const [currentStep, setCurrentStep] = useState(1);

  const { mutate: createLoyaltyCard, isPending: createLoyaltyCardIsPending } =
    useCreateLoyaltyCard();
  const createLoyaltyCardHandler = handleSubmit((data) =>
    createLoyaltyCard(data)
  );

  const contents: { [key: number]: React.ReactNode } = {
    1: (
      <Step1SelectCard
        type={watch("card_type")}
        selectCardType={(cardId: number) => setValue("card_type", cardId)}
      />
    ),
    2: (
      <Step2Fields
        useFormValues={useFormValues}
        selectedCustomerName={selectedCustomerName}
        setSelectedCustomerName={setSelectedCustomerName}
        selectedCustomerPhone={selectedCustomerPhone}
        setSelectedCustomerPhone={setSelectedCustomerPhone}
        selectedCustomerID={selectedCustomerID}
        setSelectedCustomerID={setSelectedCustomerID}
      />
    ),
    3: (
      <Step3Result
        selectedCustomerName={selectedCustomerName}
        data={getValues()}
      />
    ),
  };
// در LoyaltyCardConfig کامپوننت
const onNextHandler = handleSubmit((data) => {
  if (currentStep === 1 && !data.card_type)
    return toast.error("انتخاب یکی از تم‌ها جهت ادامه الزامی میباشد.");
  
  if (currentStep === 2 && !data.customer_id) {
    console.log("Customer ID is empty:", data.customer_id); // برای دیباگ
    return toast.error("انتخاب یک مشتری برای کارت جهت ادامه الزامی میباشد.");
  }
  
  setCurrentStep((prev) => prev + 1);
});
  return (
    <div className="min-h-screen w-full max-w-3xl mx-auto flex flex-col pb-20 px-4">
      <div className="sticky bg-white z-40 top-0 w-full max-w-3xl mx-auto">
        <h1 className="text-center my-6 text-[#AA00FF] font-semibold text-xl">
          ایجاد کارت وفاداری
        </h1>
        <Stepper2 steps={steps} currentStep={currentStep} />
      </div>

      <div className=" w-full px-0.5 sm:px-4">{contents[currentStep]}</div>

      <div className="fixed bottom-0 left-0 right-0 p-4 shadow-lg">
        <div className="flex items-center justify-center gap-4 w-full max-w-3xl mx-auto">
          <div className="w-1/3">
            {currentStep !== 1 ? (
              <button
                onClick={() => setCurrentStep((prev) => prev - 1)}
                className="w-full bg-white text-[#C73A3A] border-2 border-[#C73A3A] flex items-center justify-center text-center gap-2 rounded-full py-3 text-lg font-semibold" // افزایش سایز
              >
                <ArrowRightCircleIcon size={24} /> قبلی
              </button>
            ) : (
              <Link to={appointmentRoutes.loyaltyCards} className="w-full">
                <button className="w-full bg-white text-[#C73A3A] border-2 border-[#C73A3A] flex items-center justify-center text-center gap-2 rounded-full py-3 text-lg font-semibold">
                  لغو
                </button>
              </Link>
            )}
          </div>
          <div className="w-2/3">
            {currentStep === steps.length ? (
              <button
                onClick={createLoyaltyCardHandler}
                disabled={createLoyaltyCardIsPending}
                className="w-full bg-gradient-to-t flex items-center justify-center text-center gap-2 from-[#AA00FF] to-[#E6B4FF] rounded-full py-3 text-white text-lg font-semibold" // افزایش سایز
              >
                {createLoyaltyCardIsPending ? "در حال ثبت..." : "ثبت نهایی"}
              </button>
            ) : (
              <button
                onClick={onNextHandler}
                className="w-full bg-gradient-to-t flex items-center justify-center text-center gap-2 from-[#AA00FF] to-[#E6B4FF] rounded-full py-3 text-white text-lg font-semibold"
              >
                {currentStep === 1 ? "مرحله بعدی" : "مرحله بعدی"}
                <MoveLeft color="white" size={24} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyCardConfig;
