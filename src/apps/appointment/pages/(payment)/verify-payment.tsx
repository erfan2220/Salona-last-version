import { CheckCircle2Icon } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { appointmentRoutes } from '@appointment/routes';
import zarinPalLogo from '@/assets/images/zarin-pal.png';
import { useVerifyPayment } from '@appointment/services/Payment';
import { PageLoading } from '@/components/PageLoading';
import { AxiosError } from 'axios';

interface ErrorResponse {
  error?: string;
  message?: string;
}

const VerifyPayment = () => {
  const { data, isLoading, error } = useVerifyPayment();
  return (
    <div className="relative flex h-screen w-full items-center justify-center px-4 bg-[url('@/assets/images/bg-pattern.jpg')] bg-cover bg-center bg-opacity-0 before:absolute before:w-full before:h-full before:bg-white/70 before:-z-1">
      <PageLoading show={isLoading} />
      {error ? (
        <Card
          className="relative mx-auto w-96 z-1 text-gray-700 shadow-red-300"
          data-aos="fade-up"
        >
          <CardHeader>
            <CheckCircle2Icon className="mx-auto size-16 border-2 border-red-500 text-red-500 p-1 rounded-full mb-5" />
            <CardTitle className="text-3xl text-center">
              پرداخت ناموفق
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-16 items-center justify-center">
            <CardDescription className="text-center">
              {((error as AxiosError)?.response?.data as ErrorResponse)
                ?.error ??
                ((error as AxiosError)?.response?.data as ErrorResponse)
                  ?.message ??
                'خطا در فرآیند پرداخت'}
              <br />
              <br />
              در صورت کسر شدن مبلغ از حساب‌تان لطفا شکیبا باشید. مبلغ کسر شده تا
              72 ساعت بعد از تراکنش ناموفق به حساب شما بازگردانده خواهد شد.
            </CardDescription>
            <Link to={appointmentRoutes.smsSubscription}>
              <Button variant="destructive">بازگشت به صفحه خرید</Button>
            </Link>
          </CardContent>
        </Card>
      ) : data ? (
        <Card
          className="relative mx-auto w-96 z-1 text-gray-700 shadow-green-300"
          data-aos="fade-up"
        >
          <CardHeader>
            <CheckCircle2Icon className="mx-auto size-16 border-2 border-green-500 text-green-500 p-1 rounded-full mb-5" />
            <CardTitle className="text-3xl text-center">پرداخت موفق</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-16 items-center justify-center\">
            <CardDescription className="text-center">
              {data.message ?? 'خرید شما با موفقیت انجام شد.'}
            </CardDescription>
            <ul className="space-y-5">
              <li className="flex items-center justify-start gap-2">
                درگاه پرداخت:
                <img src={zarinPalLogo} alt="..." className="size-8" />
                <b>زرین پال</b>
              </li>
              <li className="flex items-center justify-start gap-2">
                کد پیگیری: <b>{data.tracking_code}</b>
              </li>
            </ul>
            <a href={appointmentRoutes.explore}>
              <Button variant="outline" className="bg-green-600 text-white">
                بازگشت به صفحه اصلی
              </Button>
            </a>
          </CardContent>
        </Card>
      ) : (
        <></>
      )}
    </div>
  );
};

export default VerifyPayment;
