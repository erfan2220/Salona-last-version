import { ILoyaltyCardTemplateProps } from '@/apps/appointment/utils/types';
import logo from '@/assets/images/logo.png';
import cosmetic1 from '@appointment/assets/images/loyalty-cards/cosmetic1.png';
import { PlusIcon, XIcon } from 'lucide-react';
import { ClipLoader } from 'react-spinners';

const Echo = ({
  data,
  onEmptyItemsClick,
  isEmptyLoading,
  onFillItemsClick,
  isFillLoading,
}: ILoyaltyCardTemplateProps) => {
  return (
    <div className="w-full bg-white max-w-[450px] relative rounded-xl overflow-hidden border shadow-2xl flex flex-col gap-3 items-center justify-center p-3 transition-all">
      <div className="w-full relative flex flex-col items-center justify-center gap-3 p-3 transition-all bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat">
        <img src={logo} className="size-10 md:size-12 absolute top-2 right-2" />
        <p
          className="font-boblious text-4xl text-primary"
          style={{
            textShadow: 'black 1px 1px 1px,black 1px 2px 3px',
          }}
        >
          Loyalty Card
        </p>
        <p className="text-gray-800 text-2xl font-hayat">
          {data.customer_name}
        </p>
      </div>
      <div className="flex-1 flex flex-col w-full transition-all">
        {data.predicted_number_of_visits - data.number_of_visits <= 0 ? (
          <div className="text-primary text-center mb-2 px-3 font-bold font-hayat">
            نوبت های این کارت به اتمام رسیده است
          </div>
        ) : (
          <div className="text-gray-600 text-center mb-2 px-3 text-2xl font-hayat">
            <b className="text-red-500 font-vazirmatn">
              {data.predicted_number_of_visits - data.number_of_visits}{' '}
            </b>
            <b className="text-orange-400 font-hayat">حضور</b> دیگر مانده تا
            دریافت <b className="text-primary font-hayat">جایزه</b>
          </div>
        )}
        <div className="text-gray-600 text-xl text-center px-3 font-hayat">
          <b className="text-primary font-digiMadasi">جایزه: </b>
          {data.description_of_discount}
        </div>
        <br />
        <div
          className="max-h-[calc(100vh-240px)] flex-1 w-fit mx-auto grid gap-3 pb-5 px-2 place-items-center overflow-auto"
          style={{
            gridTemplateColumns: `repeat(${
              data.predicted_number_of_visits >= 6
                ? Math.ceil(data.predicted_number_of_visits / 2)
                : 4
            }, minmax(0, 1fr))`,
          }}
        >
          {Array.from(
            { length: data.predicted_number_of_visits },
            (_, index) => {
              const emptyLoading =
                index === data.number_of_visits && isEmptyLoading;
              const fillLoading =
                index + 1 === data.number_of_visits && isFillLoading;
              if (index < data.number_of_visits) {
                return (
                  <div
                    key={index}
                    className="relative bg-primary/10 p-2 rounded-full cursor-pointer"
                    onClick={() =>
                      onFillItemsClick?.(index - data.primary_number_of_visits)
                    }
                  >
                    {fillLoading ? (
                      <div className="flex items-center justify-center size-8 sm:size-10">
                        <ClipLoader color="hsl(var(--primary))" size={25} />
                      </div>
                    ) : (
                      <>
                        <img src={cosmetic1} className="size-8 sm:size-10" />
                        {onFillItemsClick &&
                        index >= data.primary_number_of_visits ? (
                          <XIcon className="absolute size-5 sm:size-6 p-1 -bottom-1 -left-1 bg-primary text-white rounded-full" />
                        ) : (
                          <></>
                        )}
                      </>
                    )}
                  </div>
                );
              }
              return (
                <div
                  key={index}
                  className="relative bg-primary/10 p-2 rounded-full cursor-pointer"
                  onClick={onEmptyItemsClick}
                >
                  {emptyLoading ? (
                    <div className="flex items-center justify-center size-8 sm:size-10">
                      <ClipLoader color="hsl(var(--primary))" size={25} />
                    </div>
                  ) : (
                    <>
                      <img
                        src={cosmetic1}
                        className="size-8 sm:size-10 grayscale opacity-30"
                      />
                      {onEmptyItemsClick && (
                        <PlusIcon className="absolute size-5 sm:size-6 p-1 -bottom-1 -left-1 bg-primary text-white rounded-full" />
                      )}
                    </>
                  )}
                </div>
              );
            },
          )}
        </div>
        {data.extera_description && (
          <div className="text-gray-600 text-xl text-center px-3 my-5 font-hayat">
            <b className="text-primary font-digiMadasi">توضیحات اضافی: </b>
            {data.extera_description}
          </div>
        )}
      </div>
    </div>
  );
};

export default Echo;
