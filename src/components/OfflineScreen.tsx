import { RotateCcwIcon, UnplugIcon } from 'lucide-react';
import { Button } from './ui/button';

const OfflineScreen = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-5 p-5 text-center">
      <UnplugIcon className="size-28 text-gray-500" />
      <p className="text-xl font-bold">ارتباط برقرار نشد.</p>
      <p className="text-lg">
        لطفا اتصال دستگاه خود به اینترنت را بررسی و مجددا تلاش کنید
      </p>
      <br />
      <Button
        onClick={() => window.location.reload()}
        size="lg"
        className="text-lg"
      >
        <RotateCcwIcon />
        تلاش مجدد
      </Button>
    </div>
  );
};

export default OfflineScreen;
