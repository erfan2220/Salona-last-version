import { useGetUserUsedDiamonds } from '@/apps/appointment/services/Prize';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { formatPersianDate } from '@/utils/date-time';
import { GemIcon, HistoryIcon } from 'lucide-react';
import getDiamondVector from '@appointment/assets/images/get-diamond.svg';
import { Pagination } from '@/components/ui/pagination';

const UsedDiamonds = () => {
  // ============================================
  // ================ READ ======================
  // ============================================
  const { data, isLoading, error, isError, refetch } = useGetUserUsedDiamonds();
  // ============================================
  return (
    <div>
      {isError ? (
        <ErrorComponentFallback error={error} refetch={refetch} />
      ) : isLoading ? (
        <div className="flex flex-col gap-2">
          {new Array(10).fill('').map((_, index) => (
            <Skeleton key={index} className="w-full h-20" />
          ))}
        </div>
      ) : data?.items && data.items.length > 0 ? (
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.items.map((item, index) => {
            const [date, time] = item.creation_time.split(' ');
            return (
              <div
                key={index}
                className="w-full flex items-center overflow-hidden justify-between p-3 gap-5 bg-primary/10 border border-gray-200 rounded-lg shadow-sm"
              >
                <div className="flex flex-1 flex-col gap-1">
                  <p className="font-bold text-sm md:text-base">
                    {item.prize ?? 'نامشخص'}
                  </p>
                  <p className="font-bold text-sm md:text-base text-sky-500">
                    <GemIcon className='inline -mt-1 size-4'/> {item.amount} الماس
                  </p>
                  <p className="text-sm">
                    {formatPersianDate(date)} - {time.slice(0, 5)}
                  </p>
                </div>
                <div className="w-16 md:w-20">
                  <img src={getDiamondVector} height="100%" width="100%" />
                </div>
              </div>
            );
          })}
          <Pagination totalCount={data.total} pageSize={data.per_page} />
        </div>
      ) : (
        <div className="text-center flex items-center justify-center flex-col py-10 px-5 gap-2">
          <HistoryIcon className="size-24 text-gray-300" />
          <p className="text-gray-500">
            هنوز الماسی را به جایزه تبدیل نکرده اید! برای دریافت جایزه به بخش
            جوایز مراجعه نمایید.
          </p>
        </div>
      )}
    </div>
  );
};

export default UsedDiamonds;
