import { useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useGenerateRegisterOTP, useLoginUser } from "@/services/Account";
import { AxiosError } from "axios";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { numberOnInputHandler } from "@/utils/fa-to-en-numbers";
import { MOBILE_REGEX_PATTERN } from "@/utils/constants";
import ROUTES_OBJECT from "@/routes/RoutesObject";
import Captcha from "@/components/Captcha";
import { validateCaptcha } from "react-simple-captcha";

const LoginForm = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [captchaValue, setCaptchaValue] = useState("");
  const captchaInputRef = useRef<HTMLInputElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ mobile: string }>({
    defaultValues: { mobile: "" },
  });
  const { mutate: loginUser, isPending } = useLoginUser();
  const { mutate: generateRegisterOTP, isPending: generateRegisterOTPPending } =
    useGenerateRegisterOTP();

  const confirmMobileHandler = handleSubmit(async (data) => {
    if (!captchaValue) {
      if (captchaInputRef.current) captchaInputRef.current.focus();
      return toast.error(
        "تکمیل کپچا برای جلوگیری از ورود ربات ها ضروری میباشد."
      );
    }
    const isValidCaptcha = validateCaptcha(captchaValue);
    if (!isValidCaptcha) {
      setCaptchaValue("");
      return toast.error(
        "مقادیر وارد شده برای کپچا اشتباه است. لطفا ورودی های خود را مجددا بررسی نمایید."
      );
    }
    loginUser(
      { phone_number: data.mobile },
      {
        onSuccess: (response) => {
          if (response.status >= 200 && response.status < 300) {
            toast.success("کد احراز هویت با موفقیت ارسال شد.");
            const prevParams = Object.fromEntries(searchParams);
            setSearchParams({
              ...prevParams,
              mobile: data.mobile,
            });
          }
        },
        onError: (error) => {
          if ((error as AxiosError).response?.status === 403) {
            toast.error("شماره تلفن تایید نشده است");
            generateRegisterOTP(
              { phone_number: data.mobile },
              {
                onSuccess: (response) => {
                  if (response.status >= 200 && response.status < 300) {
                    toast.success(
                      `کد احراز هویت به شماره ${data.mobile} ارسال شد.`
                    );
                    navigate(`${ROUTES_OBJECT.register}?mobile=${data.mobile}`);
                  }
                },
              }
            );
          }
        },
      }
    );
  });

  return (
    <Card
      className="bg-[url('@/assets/images/loginbackground.svg')] bg-white bg-opacity-80
    relative mx-auto w-full sm:w-96 min-h-screen z-1 flex items-center justify-center bg-cover bg-center"
      data-aos="fade-up"
    >
      <div>
        <div className="absolute top-0 left-0 w-full h-full bg-white opacity-80 z-0" />
        <CardHeader className="relative z-10">
          {/*<CardTitle className="text-3xl text-center mb-1 text-white">*/}
          {/*  ورود*/}
          {/*</CardTitle>*/}
          <CardDescription className=" text-center text-black opacity-90 ">
            لطفا شماره موبایل خود را وارد نمایید
          </CardDescription>
        </CardHeader>
        <CardContent className="relative z-10">
          <form className="grid gap-4 mt-2" onSubmit={confirmMobileHandler}>
            <div className="relative ">
              <Input
                placeholder="شماره موبایل"
                id="mobile"
                // type="number"
                inputMode="tel"
                {...register("mobile", {
                  required: true,
                  pattern: MOBILE_REGEX_PATTERN,
                })}
                error={errors.mobile}
                className=" pe-4 border-[1px] border-[#000] border-opacity-40"
                onInput={numberOnInputHandler}
              />
            </div>
            <Captcha
              ref={captchaInputRef}
              inputClassName=""
              value={captchaValue}
              onChange={setCaptchaValue}
            />
            <button
              className="relative mt-16 inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-[#0693E3]
           focus:ring-offset-2 focus:ring-offset-[#0693E3]"
            >
              <span
                className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
            bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
              />
              <span
                className="inline-flex h-full w-full cursor-pointer items-center justify-center
             rounded-full bg-white px-3 py-[13px] text-[20px] font-medium text-black backdrop-blur-3xl"
              >
                ورود
              </span>
            </button>
          </form>
          <div className=" text-center text-sm text-black ">
            <Link to={ROUTES_OBJECT.question} className="underline ">
              <Button
                type="submit"
                className="w-full mt-[16px] py-[28px] bg-gradient-to-l from-[#AA00FF] to-[#0693E3]  text-white  font-bold text-[20px] rounded-full"
                variant="outline"
                isLoading={isPending || generateRegisterOTPPending}
              >
                ثبت نام
              </Button>
            </Link>
          </div>
        </CardContent>
      </div>
      {/* <WavesSVG fill="#ffffff" /> */}
    </Card>
  );
};

export default LoginForm;
