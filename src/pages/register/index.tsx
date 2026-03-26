import { useSearchParams } from "react-router-dom";
import RegisterForm from "./+components/registerForm";
import OTPForm from "@/components/OTPForm";
import QuestionsForm from "../question/index";
import { useCheckOTP, useGenerateRegisterOTP } from "@/services/Account";

const Register = () => {
  const [searchParams] = useSearchParams();
  const { mutate: generateRegisterOTP, isPending: generateRegisterOTPPending } =
    useGenerateRegisterOTP();
  const { mutate: checkOTP, isPending: checkOTPPending } = useCheckOTP();

  const mobile = searchParams.get("mobile");
  const showQuestions = !mobile && localStorage.getItem("registrationData");

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-[url('@/assets/images/bg-pattern.jpg')] bg-cover bg-center bg-opacity-0 before:absolute before:w-full before:h-full before:bg-white/70 before:-z-1">
      {mobile ? (
        <OTPForm
          onResend={generateRegisterOTP}
          isResendLoading={generateRegisterOTPPending}
          onConfirm={checkOTP}
          isConfirmLoading={checkOTPPending}
        />
      ) : showQuestions ? (
        <QuestionsForm />
      ) : (
        <RegisterForm />
      )}
    </div>
  );
};

export default Register;
