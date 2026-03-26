import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  useGetQuestions,
  useRegisterUser,
  // useGenerateRegisterOTP,
} from "@/services/Account";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
// import { toast } from "react-hot-toast";
import ROUTES_OBJECT from "@/routes/RoutesObject";

const QuestionsForm = () => {
  const q = useGetQuestions();
  const { isPending } = useRegisterUser();
  // const { mutate: registerUser, isPending } = useRegisterUser();
  // const { mutate: generateOTP } = useGenerateRegisterOTP();
  // const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const questionArray = q.data ?? [];
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{
    [questionId: number]: string;
  }>({});

  const currentQuestion = questionArray[currentStep];
  const selectedAnswer = answers[currentQuestion?.question_id] || "";

  const handleOptionSelect = (value: string) => {
    setAnswers({
      ...answers,
      [currentQuestion.question_id]: value,
    });
  };

  // const handleNext = () => {
  //   if (currentStep < questionArray.length - 1) {
  //     setCurrentStep(currentStep + 1);
  //   } else {
  //     const registrationData = JSON.parse(
  //       localStorage.getItem("registrationData") || "{}"
  //     );

  //     //sent information to server
  //     registerUser(
  //       {
  //         name: registrationData.name,
  //         phone_number: registrationData.phone_number,
  //         referral_code: registrationData.referral_code,
  //         first_question_answer: answers[questionArray[0].question_id],
  //         second_question_answer: answers[questionArray[1].question_id],
  //         first_question: questionArray[0].question_text,
  //         second_question: questionArray[1].question_text,
  //       },
  //       {
  //         onSuccess: () => {
  //           generateOTP(
  //             { phone_number: registrationData.phone_number },
  //             {
  //               onSuccess: () => {
  //                 toast.success("کد تایید به شماره شما ارسال شد");
  //                 setSearchParams({ mobile: registrationData.phone_number });
  //                 window.location.href = `/register?mobile=${registrationData.phone_number}`;
  //               },
  //               onError: (error) => {
  //                 toast.error("خطا در ارسال کد تایید");
  //                 console.error(error);
  //                 console.log(searchParams.get("mobile"));
  //               },
  //             }
  //           );
  //         },
  //         onError: (error) => {
  //           toast.error("خطا در ثبت اطلاعات");
  //           console.error(error);
  //         },
  //       }
  //     );
  //   }
  // };

  const handleNext = () => {
    if (currentStep < questionArray.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      localStorage.setItem(
        "questionAnswers",
        JSON.stringify({
          first_question: questionArray[0].question_text,
          first_answer: answers[questionArray[0].question_id],
          second_question: questionArray[1].question_text,
          second_answer: answers[questionArray[1].question_id],
        })
      );

      navigate(ROUTES_OBJECT.register);
    }
  };

  return (
    <div
      className="relative flex h-screen w-full items-center justify-center  bg-[url('@/assets/images/bg-pattern.jpg')] bg-cover bg-center
    bg-opacity-0 before:absolute before:w-full before:h-full before:bg-white/70 before:-z-1"
    >
      <Card
        className="bg-[url('@/assets/images/loginbackground.svg')] bg-white bg-opacity-80
    relative  sm:w-96 z-1  w-full min-h-screen z-1 flex items-center justify-center bg-cover bg-center"
        data-aos="fade-up"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-white opacity-80 z-0" />

        <CardContent className="relative z-10 ">
          <form className="grid gap-4 mt-16">
            {currentQuestion ? (
              <div className="mb-6">
                <p className="font-bold mb-8 text-lg ">
                  {currentQuestion.question_text}
                </p>

                <ul className="space-y-6">
                  {currentQuestion?.options?.map(
                    (option: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start justify-start text-right"
                      >
                        <button
                          type="button"
                          onClick={() => handleOptionSelect(option)}
                          className={`flex items-start justify-start gap-2 w-full px-3 rounded-full text-sm transition-all duration-150 `}
                        >
                          <span
                            className={`w-5 h-5 flex items-center justify-center rounded-full border-2 ${
                              selectedAnswer === option
                                ? "border-[#379b20] bg-[#379b20] text-white"
                                : "border-gray-400"
                            }`}
                          >
                            {selectedAnswer === option && <Check size={16} />}
                          </span>
                          <span className="text-right flex-1 text-black/90 text-sm">
                            {option}
                          </span>
                        </button>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ) : (
              <p className="text-gray-500 text-center">
                در حال بارگذاری سوالات...
              </p>
            )}

            <Button
              type="button"
              className="w-full mt-[16px] py-[28px] bg-gradient-to-l from-[#AA00FF] to-[#0693E3] text-white font-bold text-[20px] rounded-full"
              variant="outline"
              disabled={!selectedAnswer}
              onClick={handleNext}
              isLoading={isPending}
            >
              {currentStep < questionArray.length - 1 ? "بعدی" : "ثبت"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuestionsForm;
