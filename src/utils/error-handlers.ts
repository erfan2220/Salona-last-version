/* eslint-disable no-console */
import { Alert } from '@/components/ui/alert-dialog';
import { AxiosError } from 'axios';
import swalErrorIcon from '@/assets/images/swal-error-icon.png';

const httpStatusMessages: Record<number, string> = {
  200: 'موفقیت آمیز. درخواست با موفقیت انجام شد (200)',
  201: 'درخواست انجام شد و منجر به ایجاد یک منبع جدید شده است (201)',
  202: 'درخواست پذیرفته شده اما هنوز پردازش کامل نشده است (202)',
  204: 'سرور درخواست را با موفقیت پردازش کرده و محتوایی بازگشت نداد (204)',
  400: 'مقادیر وارد شده نامعتبر هستند (400)',
  401: 'توکن احراز هویت شما منقضی شده یا معتبر نمیباشد. لطفا مجددا وارد شوید (401)',
  403: 'شما مجوزهای لازم را ندارید (403)',
  404: 'منبع درخواستی پیدا نشد (404)',
  429: 'تعداد درخواست های ارسالی شما در لحظه بیش از حد مجاز می‌باشد. لطفا کمی صبر کنید (429)',
  500: 'خطا در برقراری ارتباط با سرور (500)',
  502: 'خطا در برقراری ارتباط با سرور (502)',
  503: 'سرور در حال حاضر در دسترس نیست (503)',
  504: 'پاسخی از سمت سرور یافت نشد (504)',
};
const defaultErrorMessage =
  'خطای پیش‌بینی نشده‌ای رخ داده است. لطفا مجددا تلاش کنید';

const errorMessageFinder = (axiosError: AxiosError) => {
  if (axiosError.response?.status === 401) {
    Alert.fire({
      imageUrl: swalErrorIcon,
      imageHeight: 150,
      title: 'خطا',
      text: httpStatusMessages[401],
    }).then(() => {
      localStorage.clear();
      window.location.href = '/';
    });
    return false;
  }
  let message;
  if (axiosError.response) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = axiosError.response.data as any;
    message =
      data?.error ||
      data?.message ||
      httpStatusMessages[axiosError.response.status] ||
      defaultErrorMessage;
  } else if (axiosError.request) {
    message = 'پاسخی از سمت سرور دریافت نشد';
    console.error('Error: No response received from server.');
  } else {
    message = 'خطا در ارسال درخواست به سرور';
    console.error('Error setting up request:', axiosError.message);
  }
  return message;
};
export const requestErrorRetryHandler = (
  failureCount: number,
  error: Error,
) => {
  const axiosError = error as AxiosError;
  const message = errorMessageFinder(axiosError);
  if (!axiosError.config?.headers.hideSwal && failureCount >= 2) {
    Alert.fire({
      imageUrl: swalErrorIcon,
      imageHeight: 150,
      title: 'خطا',
      text: message,
    });
  }
  return failureCount < 2;
};
export const mutationErrorHandler = (error: Error) => {
  const axiosError = error as AxiosError;
  const message = errorMessageFinder(axiosError);
  Alert.fire({
    imageUrl: swalErrorIcon,
    imageHeight: 150,
    title: 'خطا',
    text: message,
  });
};
