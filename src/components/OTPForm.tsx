import { useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import toast from "react-hot-toast";
import useAutofillSMS from "@/hooks/useAutofillSMS";
import { numberOnInputHandler } from "@/utils/fa-to-en-numbers";
import { UseMutateFunction } from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { ILoginForm, IOTPForm } from "@/apps/appointment/utils/types";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
};

const remainedTo90Sec = (startTime?: string): number => {
  if (!startTime) return 0;
  const startDate = new Date(startTime);
  const currentDate = new Date();
  const millisecondsPassed = currentDate.getTime() - startDate.getTime();
  const secondsPassed = Math.floor(millisecondsPassed / 1000);
  return secondsPassed <= 90 ? 90 - secondsPassed : 0;
};

const OTPForm = ({
  onConfirm,
  onResend,
}: {
  onConfirm: UseMutateFunction<AxiosResponse, Error, IOTPForm, unknown>;
  isConfirmLoading: boolean;
  onResend: UseMutateFunction<AxiosResponse, Error, ILoginForm, unknown>;
  isResendLoading: boolean;
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const mobile = searchParams.get("mobile") ?? "";
  const [OTP, setOTP] = useState<string>("");
  const [OTPReqDateTime, setOTPReqDateTime] = useState<string>(
    new Date().toISOString()
  );
  useAutofillSMS(setOTP);
  const [timer, setTimer] = useState<number>(90);
  const timerTimeoutRef = useRef<NodeJS.Timeout>();

  const resendOTPHandler = () => {
    if (timer > 0) return;

    onResend(
      { phone_number: mobile },
      {
        onSuccess: (response) => {
          if (response.status >= 200 && response.status < 300) {
            toast.success(`کد احراز هویت مجددا به شماره ${mobile} ارسال شد.`);
            setOTPReqDateTime(new Date().toISOString());
          }
        },
      }
    );
  };

  const editMobileHandler = () => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.delete("mobile");
    setSearchParams(newSearchParams);
  };

  useEffect(() => {
    if (OTPReqDateTime) {
      const remained = remainedTo90Sec(OTPReqDateTime);
      setTimer(remained);
      if (remained > 0) {
        timerTimeoutRef.current = setInterval(() => {
          setTimer((prev) => prev - 1);
        }, 1000);
      }
    }
  }, [OTPReqDateTime]);

  useEffect(() => {
    if (timer <= 0) clearInterval(timerTimeoutRef.current);
  }, [timer]);

  useEffect(() => {
    return () => {
      clearInterval(timerTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (OTP.length === 6) {
      onConfirm({ phone_number: mobile, otp_code: OTP });
    }
  }, [OTP, onConfirm, mobile]);

  return (
    <Card
      className="bg-[url('@/assets/images/loginbackground.svg')] bg-white bg-opacity-80
    relative mx-auto w-full sm:w-96 min-h-screen z-1 flex items-center justify-center bg-cover bg-center"
      data-aos="fade-up"
    >
      <div>
        <div className="absolute top-0 left-0 w-full h-full bg-white opacity-80 -z-10" />{" "}
        <CardHeader className="relative z-10 pt-8">
          {" "}
          <p className="text-center text-sm px-2 mb-1">
            کد تایید به شماره موبایل <b>{mobile}</b> ارسال شد.
          </p>
        </CardHeader>
        <CardContent className="p-6 flex-1 flex flex-col">
          {" "}
          <form
            className="flex flex-col gap-4 flex-1 justify-between"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-6">
              <div dir="ltr" className="flex items-center justify-center">
                <InputOTP
                  maxLength={6}
                  pattern={REGEXP_ONLY_DIGITS}
                  value={OTP}
                  onChange={setOTP}
                  onInput={numberOnInputHandler}
                >
                  <InputOTPGroup>
                    {[...Array(6)].map((_, index) => (
                      <InputOTPSlot
                        key={index}
                        index={index}
                        className="bg-white border-black/40 size-10 h-[80px] text-2xl"
                      />
                    ))}
                  </InputOTPGroup>
                </InputOTP>
              </div>
              <div className="relative flex items-center justify-between px-4">
                {timer <= 0 ? (
                  <div className="absolute right-3 top-2">
                    <button
                      onClick={resendOTPHandler}
                      disabled={timer > 0}
                      // isLoading={isResendLoading}
                      className="relative mt-2 inline-flex h-9 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-[#0693E3]
           focus:ring-offset-2 focus:ring-offset-[#0693E3]"
                    >
                      <span
                        className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
            bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
                      />
                      <span
                        className="inline-flex h-full w-full cursor-pointer items-center justify-center
             rounded-full bg-white px-6  text-xs font-medium text-[#AA00FF] backdrop-blur-3xl"
                      >
                        ارسال دوباره کد
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="absolute right-14 top-5">
                    {timer > 0 && (
                      <p className="inline text-primary tracking-widest">
                        {formatTime(timer)}
                      </p>
                    )}
                  </div>
                )}

                <div className="absolute left-3 top-2">
                  <button
                    onClick={editMobileHandler}
                    className="relative mt-2 inline-flex h-9 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-[#0693E3]
           focus:ring-offset-2 focus:ring-offset-[#0693E3]"
                  >
                    <span
                      className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
            bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
                    />
                    <span
                      className="inline-flex h-full w-full cursor-pointer items-center justify-center
             rounded-full bg-white px-6  text-xs font-medium text-[#AA00FF] backdrop-blur-3xl"
                    >
                      ویرایش شماره موبایل
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4 mt-24">
              {" "}
              {OTP.length === 6 ? (
                <div className="">
                  <button
                    onClick={() => setOTP("")}
                    disabled={OTP.length !== 6}
                    className="relative mt-2 w-full inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-[#0693E3]
           focus:ring-offset-2 focus:ring-offset-[#0693E3]"
                  >
                    <span
                      className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
            bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
                    />
                    <span
                      className="inline-flex h-full w-full cursor-pointer items-center justify-center
             rounded-full bg-white px-6  text-base font-medium text-[#AA00FF] backdrop-blur-3xl"
                    >
                      وارد کردن کد جدید
                    </span>
                  </button>
                </div>
              ) : (
                <div className="">
                  <button
                    onClick={() => setOTP("")}
                    disabled={OTP.length !== 6}
                    className="mt-2 w-full  h-12 overflow-hidden rounded-full p-[1px] border-2 border-gray-400 text-gray-400"
                  >
                    وارد کردن کد جدید
                  </button>
                </div>
              )}
            </div>
          </form>
        </CardContent>
      </div>
    </Card>
  );
};

export default OTPForm;

// import { useSearchParams } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import { useEffect, useRef, useState } from "react";
// import { REGEXP_ONLY_DIGITS } from "input-otp";
// import toast from "react-hot-toast";
// import { RotateCcw } from "lucide-react";
// import useAutofillSMS from "@/hooks/useAutofillSMS";
// import { numberOnInputHandler } from "@/utils/fa-to-en-numbers";
// import { UseMutateFunction } from "@tanstack/react-query";
// import { AxiosResponse } from "axios";
// import { ILoginForm, IOTPForm } from "@/apps/appointment/utils/types";
// import {
//   InputOTP,
//   InputOTPGroup,
//   InputOTPSlot,
// } from "@/components/ui/input-otp";

// const formatTime = (seconds: number) => {
//   const minutes = Math.floor(seconds / 60);
//   const remainingSeconds = seconds % 60;
//   return `${String(minutes).padStart(2, "0")}:${String(
//     remainingSeconds
//   ).padStart(2, "0")}`;
// };

// const remainedTo90Sec = (startTime?: string): number => {
//   if (!startTime) return 0;
//   const startDate = new Date(startTime);
//   const currentDate = new Date();
//   const millisecondsPassed = currentDate.getTime() - startDate.getTime();
//   const secondsPassed = Math.floor(millisecondsPassed / 1000);
//   return secondsPassed <= 90 ? 90 - secondsPassed : 0;
// };

// const OTPForm = ({
//   onConfirm,
//   isConfirmLoading,
//   onResend,
//   isResendLoading,
// }: {
//   onConfirm: UseMutateFunction<AxiosResponse, Error, IOTPForm, unknown>;
//   isConfirmLoading: boolean;
//   onResend: UseMutateFunction<AxiosResponse, Error, ILoginForm, unknown>;
//   isResendLoading: boolean;
// }) => {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const mobile = searchParams.get("mobile") ?? "";
//   const [OTP, setOTP] = useState<string>("");
//   const [OTPReqDateTime, setOTPReqDateTime] = useState<string>(
//     new Date().toISOString()
//   );
//   useAutofillSMS(setOTP);
//   const [timer, setTimer] = useState<number>(90);
//   const timerTimeoutRef = useRef<NodeJS.Timeout>();

//   const confirmOTPHandler = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (OTP.length !== 6) {
//       toast.error("مقادیر وارد شده صحیح نیست.");
//       return;
//     }
//     onConfirm({ phone_number: mobile, otp_code: OTP });
//   };

//   const resendOTPHandler = () => {
//     if (timer > 0) return;
//     onResend(
//       { phone_number: mobile },
//       {
//         onSuccess: (response) => {
//           if (response.status >= 200 && response.status < 300) {
//             toast.success(`کد احراز هویت مجددا به شماره ${mobile} ارسال شد.`);
//             setOTPReqDateTime(new Date().toISOString());
//           }
//         },
//       }
//     );
//   };

//   const editMobileHandler = () => {
//     const newSearchParams = new URLSearchParams(searchParams);
//     newSearchParams.delete("mobile");
//     setSearchParams(newSearchParams);
//   };

//   useEffect(() => {
//     if (OTPReqDateTime) {
//       const remained = remainedTo90Sec(OTPReqDateTime);
//       setTimer(remained);
//       if (remained > 0) {
//         timerTimeoutRef.current = setInterval(() => {
//           setTimer((prev) => prev - 1);
//         }, 1000);
//       }
//     }
//   }, [OTPReqDateTime]);

//   useEffect(() => {
//     if (timer <= 0) clearInterval(timerTimeoutRef.current);
//   }, [timer]);

//   useEffect(() => {
//     return () => {
//       clearInterval(timerTimeoutRef.current);
//     };
//   }, []);

//   return (
//     <Card
//       className="bg-[url('@/assets/images/loginbackground.svg')] bg-white bg-opacity-80
//     relative mx-auto w-96 z-1 py-[100px]"
//       data-aos="fade-up"
//     >
//       <div className="absolute top-0 left-0 w-full h-full bg-white opacity-80 -z-10" />{" "}
//       <CardHeader className="relative z-10 pt-8">
//         {" "}
//         <p className="text-center mb-1">
//           کد تایید به شماره موبایل <b>{mobile}</b> ارسال شد.
//         </p>
//         <button
//           onClick={editMobileHandler}
//           className="text-primary font-bold text-sm text-center"
//         >
//           ویرایش شماره موبایل
//         </button>
//       </CardHeader>
//       <CardContent className="p-6 flex-1 flex flex-col">
//         {" "}
//         <form
//           className="flex flex-col gap-4 flex-1 justify-between"
//           onSubmit={confirmOTPHandler}
//         >
//           <div className="space-y-6">
//             <div dir="ltr" className="flex items-center justify-center">
//               <InputOTP
//                 maxLength={6}
//                 pattern={REGEXP_ONLY_DIGITS}
//                 value={OTP}
//                 onChange={setOTP}
//                 onInput={numberOnInputHandler}
//               >
//                 <InputOTPGroup>
//                   {[...Array(6)].map((_, index) => (
//                     <InputOTPSlot
//                       key={index}
//                       index={index}
//                       className="bg-white border-black/40 size-12 h-[80px] text-2xl"
//                     />
//                   ))}
//                 </InputOTPGroup>
//               </InputOTP>
//             </div>
//             <div className="flex items-center justify-center gap-3">
//               {timer > 0 && (
//                 <p className="inline text-primary tracking-widest">
//                   {formatTime(timer)}
//                 </p>
//               )}
//               <Button
//                 variant="ghost"
//                 type="button"
//                 onClick={resendOTPHandler}
//                 disabled={timer > 0}
//                 isLoading={isResendLoading}
//               >
//                 ارسال مجدد <RotateCcw className="mr-2" />
//               </Button>
//             </div>
//           </div>

//           <div className="space-y-4">
//             {" "}
//             <Button
//               type="submit"
//               className="w-full rounded-full"
//               isLoading={isConfirmLoading}
//             >
//               تایید
//             </Button>
//             <Button
//               variant="outline"
//               size="lg"
//               type="button"
//               className="w-full rounded-full text-gray-500 border-2 border-[rgba(6, 147, 227, 1)]"
//               onClick={() => setOTP("")}
//             >
//               وارد کردن کد جدید
//             </Button>
//           </div>
//         </form>
//       </CardContent>
//     </Card>
//   );
// };

// export default OTPForm;
