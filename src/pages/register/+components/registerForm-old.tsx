// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { useForm } from "react-hook-form";
// import toast from "react-hot-toast";

// const RegisterForm = () => {
//   const navigate = useNavigate();
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<{ name: string }>({
//     defaultValues: {
//       name: "",
//     },
//   });

//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const onSubmit = handleSubmit(() => {
//     setIsSubmitting(true);

//     setTimeout(() => {
//       toast.success("ثبت نام با موفقیت انجام شد");
//       navigate("/register/question");
//     }, 1000);
//   });

//   return (
//     <Card
//       className="bg-[url('@/assets/images/loginbackground.svg')] bg-white bg-opacity-80 relative mx-auto w-96 h-lvh z-1 py-[100px]"
//       data-aos="fade-up"
//     >
//       <div className="absolute top-0 left-0 w-full h-full bg-white opacity-80 z-0" />
//       <CardHeader className="relative z-10">
//         <CardDescription className="text-center text-black/90">
//           لطفا نام و نام خانوادگی خود را وارد نمایید
//         </CardDescription>
//       </CardHeader>
//       <CardContent className="relative z-10">
//         <form className="grid gap-4" onSubmit={onSubmit}>
//           <Input
//             placeholder="نام و نام خانوادگی"
//             {...register("name", {
//               required: "لطفا نام را وارد کنید",
//               maxLength: {
//                 value: 30,
//                 message: "حداکثر ۳۰ کاراکتر مجاز است",
//               },
//             })}
//             error={errors.name}
//             className="rounded-full py-5 ps-4"
//           />

//           <Button
//             type="submit"
//             className="w-full mt-[200px] py-[28px] bg-gradient-to-l from-[#AA00FF] to-[#0693E3] text-white font-bold text-[20px] rounded-full"
//             variant="outline"
//             isLoading={isSubmitting}
//           >
//             ثبت نام
//           </Button>
//         </form>
//       </CardContent>
//     </Card>
//   );
// };

// export default RegisterForm;

// import { useRef, useState } from "react";
// import { Link, useSearchParams } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import ROUTES_OBJECT from "@/routes/RoutesObject";
// import { useForm } from "react-hook-form";
// import toast from "react-hot-toast";
// import WavesSVG from "@/components/WavesSVG";
// import { ContactIcon } from "lucide-react";
// import { useGenerateRegisterOTP, useRegisterUser } from "@/services/Account";
// import { numberOnInputHandler } from "@/utils/fa-to-en-numbers";
// import { MOBILE_REGEX_PATTERN } from "@/utils/constants";
// import Captcha from "@/components/Captcha";
// import { validateCaptcha } from "react-simple-captcha";

// const RegisterForm = () => {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const ref = searchParams.get("ref") ?? "";
//   const [showReferralInput, setShowReferralInput] = useState<boolean>(!!ref);
//   const [captchaValue, setCaptchaValue] = useState("");
//   const captchaInputRef = useRef<HTMLInputElement>(null);
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<{
//     name: string;
//     mobile: string;
//     referral_code: string;
//   }>({
//     defaultValues: {
//       name: "",
//       mobile: "",
//       referral_code: ref,
//     },
//   });
//   const { mutate: registerUser, isPending } = useRegisterUser();
//   const { mutate: generateRegisterOTP, isPending: generateRegisterOTPPending } =
//     useGenerateRegisterOTP();

//   const confirmMobileHandler = handleSubmit((data) => {
//     if (!captchaValue) {
//       if (captchaInputRef.current) captchaInputRef.current.focus();
//       return toast.error(
//         "تکمیل کپچا برای جلوگیری از ورود ربات ها ضروری میباشد."
//       );
//     }
//     const isValidCaptcha = validateCaptcha(captchaValue);
//     if (!isValidCaptcha) {
//       setCaptchaValue("");
//       return toast.error(
//         "مقادیر وارد شده برای کپچا اشتباه است. لطفا ورودی های خود را مجددا بررسی نمایید."
//       );
//     }
//     registerUser(
//       {
//         name: data.name,
//         phone_number: data.mobile,
//         referral_code: data.referral_code,
//       },
//       {
//         onSuccess: (response) => {
//           if (response.status >= 200 && response.status < 300) {
//             toast.success(
//               response.data.message ?? "ثبت نام با موفقیت انجام شد"
//             );
//             generateRegisterOTP(
//               { phone_number: data.mobile },
//               {
//                 onSuccess: (response) => {
//                   if (response.status >= 200 && response.status < 300) {
//                     toast.success(
//                       `کد احراز هویت به شماره ${data.mobile} ارسال شد.`
//                     );
//                     setSearchParams({ mobile: data.mobile });
//                   }
//                 },
//               }
//             );
//           }
//         },
//       }
//     );
//   });

//   return (
//     <Card
//       className="bg-[url('@/assets/images/loginbackground.svg')] bg-white bg-opacity-80
//     relative mx-auto w-96 h-lvh z-1 py-[100px]"
//       data-aos="fade-up"
//     >
//       <div className="absolute top-0 left-0 w-full h-full bg-white opacity-80 z-0" />
//       <CardHeader className="relative z-10">
//         <CardDescription className="text-center text-black/90">
//           لطفا نام و نام خانوادگی خود را وارد نمایید
//         </CardDescription>
//       </CardHeader>
//       <CardContent className="relative z-10">
//         <form className="grid gap-4" onSubmit={confirmMobileHandler}>
//           <div className="relative">
//             <Input
//               placeholder="نام و نام خانوادگی"
//               id="name"
//               {...register("name", {
//                 required: true,
//                 maxLength: {
//                   value: 30,
//                   message: "حداکثر تعداد کاراکتر مجاز 30 حرف میباشد",
//                 },
//               })}
//               error={errors.name}
//               className=" rounded-full py-5 ps-4"
//             />
//           </div>
//           <div className="relative">
//             <Input
//               placeholder="شماره موبایل"
//               id="mobile"
//               // type="number"
//               inputMode="tel"
//               {...register("mobile", {
//                 required: true,
//                 pattern: MOBILE_REGEX_PATTERN,
//               })}
//               error={errors.mobile}
//               className=" rounded-full py-5 pe-4"
//               onInput={numberOnInputHandler}
//             />
//           </div>
//           {showReferralInput ? (
//             <div className="relative" data-aos="fade-down">
//               <Input
//                 placeholder="کد معرف"
//                 id="referral_code"
//                 {...register("referral_code", {
//                   maxLength: {
//                     value: 8,
//                     message: "حداکثر تعداد کاراکتر مجاز 8 حرف میباشد",
//                   },
//                   pattern: {
//                     value: /^[a-zA-Z0-9_.-]*$/i,
//                     message: "فرمت کد وارد شده صحیح نیست",
//                   },
//                 })}
//                 error={errors.referral_code}
//                 className="bg-primary/20 rounded-full py-5 ps-10"
//               />
//               <ContactIcon className="text-primary absolute top-2 start-2" />
//             </div>
//           ) : (
//             <button
//               type="button"
//               onClick={() => setShowReferralInput(true)}
//               className="font-bold text-primary px-2 text-sm text-right"
//             >
//               کد معرف دارید؟
//             </button>
//           )}
//           <Captcha
//             ref={captchaInputRef}
//             inputClassName="bg-primary/20"
//             value={captchaValue}
//             onChange={setCaptchaValue}
//           />
//           <Button
//             type="submit"
//             className="w-full mt-[200px] py-[28px] bg-gradient-to-l from-[#AA00FF] to-[#0693E3]  text-white  font-bold text-[20px] rounded-full"
//             variant="outline"
//             isLoading={isPending || generateRegisterOTPPending}
//           >
//             ثبت نام
//           </Button>
//         </form>
//         {/* <div className="mt-8 text-center text-sm">
//           حساب کاربری دارید؟
//           <Link to={ROUTES_OBJECT.home} className="underline ms-2">
//             ورود
//           </Link>
//         </div> */}
//       </CardContent>
//       {/* <WavesSVG /> */}
//     </Card>
//   );
// };

// export default RegisterForm;
