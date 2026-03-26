import { Navigate, useSearchParams } from "react-router-dom";
import LoginForm from "./+components/loginForm";
import OTPForm from "@/components/OTPForm";
import { useMultiAccounts } from "@appointment/hooks/useMultipleAccounts";
import { appointmentRoutes } from "@appointment/routes";
import { version } from "@package.json";
import { useCheckOTP, useLoginUser } from "@/services/Account";

const Login = () => {
  const { currectAccount } = useMultiAccounts();
  const [searchParams] = useSearchParams();
  const { mutate: loginUser, isPending: loginUserPending } = useLoginUser();
  const { mutate: checkOTP, isPending: checkOTPPending } = useCheckOTP();

  const mobile = searchParams.get("mobile");
  const return_url = searchParams.get("return_url");

  if (currectAccount) {
    if (return_url) {
      window.location.href = `${return_url}?auth=${currectAccount.authToken}`;
      return <></>;
    }
    return <Navigate to={appointmentRoutes.explore} />;
  }

  return (
    <div
      className="relative flex flex-1 h-screen w-full items-center justify-center bg-[url('@/assets/images/bg-pattern.jpg')] bg-cover bg-center
    bg-opacity-0 before:absolute before:w-full before:h-full before:bg-white/70 before:-z-1"
    >
      {mobile ? (
        <OTPForm
          onResend={loginUser}
          isResendLoading={loginUserPending}
          onConfirm={checkOTP}
          isConfirmLoading={checkOTPPending}
        />
      ) : (
        <LoginForm />
      )}
      <p className="text-sm text-gray-600 text-center fixed bottom-5 end-5">
        نسخه v{version}
      </p>
    </div>
  );
};

export default Login;
