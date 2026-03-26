import { Button } from './ui/button';
import errorImage from '@/assets/images/error.png';

export const ErrorBoundaryFallback = ({ error }: { error: Error }) => {
  return (
    <div className="grid min-h-screen place-items-center bg-white px-6 py-10 lg:px-8">
      <img src={errorImage} className="w-2/3 md:w-1/3 lg:w-1/5" />
      <p className="text-8xl font-semibold text-primary">خطا</p>
      <h1 className="mt-4 text-balance text-3xl md:text-4xl lg:text-5xl text-center font-semibold leading-relaxed text-gray-900">
        با عرض پوزش، خطایی رخ داده است
      </h1>
      <p className="mt-6 text-pretty text-center text-lg font-medium text-gray-500 sm:text-xl/8">
        لطفا مجددا تلاش کنید یا مشکل پیش آمده را به پشتیبانی وبسایت گزارش دهید.
      </p>
      <div className="border p-2 rounded-md mt-4 text-sm">
        <p>عنوان خطا: {error.name}</p>
        <hr className='my-2'/>
        <p className='break-word'>پیام خطا: {error.message}</p>
      </div>
      <br />
      <br />
      <a href="/">
        <Button size="lg">بازگشت به خانه</Button>
      </a>
    </div>
  );
};
