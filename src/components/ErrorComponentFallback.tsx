import { Button } from './ui/button';
import { RotateCcw, TriangleAlert } from 'lucide-react';

export const ErrorComponentFallback = ({
  error,
  refetch,
}: {
  error: Error;
  refetch: () => void;
}) => {
  return (
    <div className="w-full flex flex-col text-center items-center justify-center gap-5 overflow-hidden my-8 p-5">
      <div className="flex text-center items-center justify-center gap-5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-500 text-2xl">
          <TriangleAlert />
        </div>
        <h3
          className="text-xl font-semibold leading-6 text-gray-900"
          id="modal-title"
        >
          خطا
        </h3>
      </div>
      <div>
        <p className="text-base text-gray-500 mb-1">{error.message}</p>
        <p className="text-base text-gray-500">لطفا مجددا تلاش کنید</p>
      </div>
      <Button onClick={refetch} variant="destructive">
        <RotateCcw />
        تلاش مجدد
      </Button>
    </div>
  );
};
