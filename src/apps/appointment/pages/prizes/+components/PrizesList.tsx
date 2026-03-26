import {
  useCollectPrize,
  useGetPrizesList,
} from '@/apps/appointment/services/Prize';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { GemIcon } from 'lucide-react';
import { Alert } from '@/components/ui/alert-dialog';
import { IPrize } from '@/apps/appointment/utils/types';
import diamond1Image from '@appointment/assets/images/prizes/diamond1.png';
import diamond2Image from '@appointment/assets/images/prizes/diamond2.png';
import diamond3Image from '@appointment/assets/images/prizes/diamond3.png';
import diamond4Image from '@appointment/assets/images/prizes/diamond4.png';
import getDiamodVector from '@appointment/assets/images/explore-icons/gem.png';

const PrizesList = () => {
  // ============================================
  // ================ READ ======================
  // ============================================
  const { data, isLoading, error, isError, refetch } = useGetPrizesList();
  // ============================================
  // ================ CANECL ====================
  // ============================================
  const { mutate: collectPrize } = useCollectPrize();
  const collectPrizeHandler = (prize: IPrize) => {
    Alert.fire({
      imageUrl: getDiamodVector,
      imageHeight: 150,
      html: `<div><p>آیا از تبدیل <b class="text-sky-500">${prize.score} الماس</b></p>
        <p>به <b>${prize.name}</b></p>
        <p>اطمینان دارید؟</p></div>`,
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed) collectPrize(prize.name);
    });
  };
  // ============================================
  const getPrizeImage = (score: number) => {
    if (score < 70) {
      return diamond1Image;
    } else if (score >= 70 && score <= 100) {
      return diamond2Image;
    } else if (score > 100 && score <= 150) {
      return diamond3Image;
    } else if (score > 150) {
      return diamond4Image;
    }
  };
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
      ) : data && data.length > 0 ? (
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.map((item, index) => (
            <div
              key={index}
              className="w-full flex items-center overflow-hidden justify-between bg-primary/10 rounded-lg cursor-pointer"
              onClick={() => collectPrizeHandler(item)}
            >
              <div className="relative w-24 md:w-28 p-2 before:content-[''] before:absolute before:size-8 before:bg-white before:rounded-full before:-top-4 before:-left-4 after:content-[''] after:absolute after:size-8 after:bg-white after:rounded-full after:-bottom-4 after:-left-4">
                <img
                  src={getPrizeImage(item.score)}
                  height="100%"
                  width="100%"
                />
              </div>
              <div className="flex flex-1 h-full flex-col justify-center gap-1 p-3 pr-5 border-r-2 border-dashed border-gray-400/50">
                <p className="font-bold text-lg">{item.name}</p>
                <p>
                  <GemIcon className="inline -mt-1 size-5 text-sky-500" />
                  <b className="text-sky-600 text-xl">{item.score}</b> الماس
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center flex items-center justify-center flex-col py-10 gap-2">
          <GemIcon className="size-32 text-primary/20" />
          <p>
            در حال حاضر جایزه‌ای جهت ارائه به کاربران محترم وجود ندارد. لطفا در
            روز های آتی دوباره به این بخش سر بزنید تا از بروز رسانی لیست جوایز
            مطلع شوید.
          </p>
        </div>
      )}
    </div>
  );
};

export default PrizesList;
