import { useNavigate, useSearchParams } from 'react-router-dom';
import LoginForm from './+components/loginForm';
import OTPForm from '@/components/OTPForm';
import BackBtn from '@/components/BackBtn';
import { appointmentRoutes } from '@/apps/appointment/routes';
import { useCheckOTP, useLoginUser } from '@/services/Account';

const AddAccount = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { mutate: loginUser, isPending: loginUserPending } = useLoginUser();
  const { mutate: checkOTP, isPending: checkOTPPending } = useCheckOTP();

  const mobile = searchParams.get('mobile');

  return (
    <div className="relative flex h-screen w-full items-center justify-center px-4 bg-[url('@/assets/images/bg-pattern.jpg')] bg-cover bg-center bg-opacity-0 before:absolute before:w-full before:h-full before:bg-white/70 before:-z-1">
      <div className="absolute top-3 left-3 z-10">
        <BackBtn onClick={() => navigate(appointmentRoutes.explore)} />
      </div>
      {mobile ? (
        <OTPForm
          onResend={loginUser}
          isResendLoading={loginUserPending}
          onConfirm={checkOTP}
          isConfirmLoading={checkOTPPending}
        />
      ) : (
          <div className="bg-white bg-opacity-80">
            <LoginForm />
          </div>
      )}
    </div>
  );
};

export default AddAccount;
