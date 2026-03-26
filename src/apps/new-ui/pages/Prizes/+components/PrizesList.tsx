
import { ErrorComponentFallback } from "@/components/ErrorComponentFallback";
import { Skeleton } from "@/components/ui/skeleton";
import { GemIcon } from "lucide-react";
import { Alert } from "@/components/ui/alert-dialog";
import { IPrize } from "@/apps/appointment/utils/types";
import diamond1Image from "../../../assets/prizes/diamonds3.png";
import diamond2Image from "../../../assets/prizes/diamonds.png";
import diamond3Image from "../../../assets/prizes/diamondBoxMedium.png";
import diamond4Image from "../../../assets/prizes/diamondBoxFull.png";
import getDiamodVector from "../../../assets/prizes/gem.svg";
import getIcon from "../../../assets/prizes/daryaftIcon.svg";
import { useCollectPrize, useGetPrizesList } from "@/apps/new-ui/services/Prize";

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
      background: "white",
      html: `<div><p>آیا از تبدیل <b class="text-sky-500">${prize.score} الماس</b></p>
        <p>به <b>${prize.name}</b></p>
        <p>اطمینان دارید؟</p></div>`,
      showCancelButton: true,
      confirmButtonText: "بله",
      cancelButtonText: "خیر",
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
    <div className="relative max-w-2xl ">
      {isError ? (
        <ErrorComponentFallback error={error} refetch={refetch} />
      ) : isLoading ? (
        <div className="flex flex-col gap-2">
          {new Array(10).fill("").map((_, index) => (
            <Skeleton key={index} className="w-full h-20" />
          ))}
        </div>
      ) : data && data.length > 0 ? (
        <div className="w-full max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4">
          {data.map((item, index) => (
            <div
              key={index}
              className="w-full z-10 relative px-2  overflow-hidden   cursor-pointer"
            >
              <div className="relative w-full h-[300px] p-2 flex flex-col items-center justify-between bg-gradient-to-b border-2 border-[#B4DFEE] from-[#B4ECFF] to-white rounded-lg before:content-[''] before:absolute before:size-10 before:border-r-2 before:border-[#B4DFEE] before:bg-white before:rounded-full before:top-[130px] before:-left-4 after:content-[''] after:absolute after:bg-white after:size-10 after:border-l-2 after:border-[#B4DFEE] after:rounded-full after:top-[130px] after:-right-4">
                <div className="relative max-w-[120px] p-2">
                  <img
                    src={getPrizeImage(item.score)}
                    height="100%"
                    width="100%"
                  />
                </div>
                <hr className=" border-2 border-dashed border-gray-400/50 w-full mt-4" />
                <div className="flex flex-col justify-center items-center gap-1 p-3 pr-5 mt-2">
                  <p>
                    <GemIcon className="inline -mt-1 size-5 text-sky-500" />
                    <b className="text-sky-600 text-xl">{item.score}</b>
                  </p>
                  <p className="font-bold text-sm">{item.name}</p>
                </div>

                <button
                  onClick={() => collectPrizeHandler(item)}
                  className="flex gap-2 items-center justify-center text-center border-2 bg-white border-[#B4ECFF] w-full py-1 rounded-md mb-4"
                >
                  <img src={getIcon} alt="getIcon" />
                  <p>دریافت</p>
                </button>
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
      {/* <div className=" bottom-12 z-40 max-w-2xl w-full fixed flex items-center justify-center pl-6">
        <button
          onClick={() => navigate("/explore")}
          className="w-full  py-2 z-40 rounded-full  text-center border-[#999999] border-2 bg-white"
        >
          بستن
        </button>
      </div> */}
    </div>
  );
};

export default PrizesList;
