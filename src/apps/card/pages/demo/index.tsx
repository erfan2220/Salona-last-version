import { useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Grid, Pagination } from 'swiper/modules';
import { Link, useSearchParams } from 'react-router-dom';
import { CardsCategoryEnum } from '@card/utils/enums';
import { SwiperOptions } from 'swiper/types';
import { artistCardsNames, salonCardsNames } from '@card/data/card-names';
import { demoCardsImages } from '@card/data/demo-cards-images';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import TopNavLayout from '@card/layouts/TopNavLayout';
import manBarber from '@card/assets/images/man-barber.svg';
import cardRoutes from '@card/routes';

const sliderProps: SwiperOptions = {
  slidesPerView: 1,
  grid: { rows: 2, fill: 'row' },
  spaceBetween: 30,
  modules: [Grid, Pagination],
  pagination: { clickable: true },
  breakpoints: {
    300: {
      slidesPerView: 2,
      grid: { rows: 2 },
    },
    768: {
      slidesPerView: 3,
      grid: { rows: 2 },
    },
    1024: {
      slidesPerView: 4,
      grid: { rows: 2 },
    },
    1280: {
      slidesPerView: 5,
      grid: { rows: 2 },
    },
  },
};
const Demo = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCardsCat = searchParams.get('category');
  const cardsList = useMemo(
    () =>
      selectedCardsCat === 'women'
        ? artistCardsNames.filter((item) => item.type === 'woman')
        : selectedCardsCat === 'men'
          ? artistCardsNames.filter((item) => item.type === 'man')
          : selectedCardsCat === 'salons'
            ? salonCardsNames
            : [],
    [selectedCardsCat],
  );
  return (
    <TopNavLayout>
      <div className="container mx-auto min-h-screen flex flex-col items-center justify-between pt-24">
        <div className="flex-1 w-full max-w-screen-xl flex flex-col gap-8 items-center justify-start px-5 pt-20 pb-20 bg-primary/20 rounded-t-full lg:rounded-t-[8rem]">
          <p className="text-center w-3/4 md:w-1/2">
            با مشاهده دمو کارت ویزیت‌ها در این بخش میتوانید طراحی مطابق با سلیقه
            خود را پیدا کنید.
          </p>
          {selectedCardsCat ? (
            <Swiper className="size-full !pb-16" dir="rtl" {...sliderProps}>
              {cardsList.map(({ name, id }) => (
                <SwiperSlide key={id}>
                  <Link
                    to={(selectedCardsCat === 'salons'
                      ? cardRoutes.demo_salonCards_cardId
                      : cardRoutes.demo_artistCards_cardId
                    ).replace(':cardId', `${id}`)}
                    className="flex flex-col gap-3 h-72 sm:h-96 select-none"
                  >
                    <div
                      className="flex-1 bg-gray-200 shadow-lg rounded-lg bg-cover bg-top hover:bg-bottom transition-all duration-500 cursor-pointer"
                      style={{
                        backgroundImage:
                          selectedCardsCat === 'salons'
                            ? `url('${
                                demoCardsImages[CardsCategoryEnum.salonCards][
                                  id
                                ]
                              }')`
                            : `url('${
                                demoCardsImages[CardsCategoryEnum.artistCards][
                                  id
                                ]
                              }')`,
                      }}
                    ></div>
                    <div className="bg-primary text-white text-xl text-center p-3 rounded-tl-2xl rounded-br-2xl">
                      {name}
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-8">
              <button
                onClick={() =>
                  setSearchParams({
                    category: 'women',
                  })
                }
                className="w-full sm:w-96 relative bg-white rounded-2xl min-h-36 h-full flex flex-col justify-center"
              >
                <div className="flex items-center gap-2 p-3">
                  <h2 className="font-bold text-base md:text-lg">
                    ویژه خانم‌ها
                  </h2>
                </div>
                <div className="absolute end-0 w-1/2 max-w-48 top-1/2 -translate-y-1/2">
                  <DotLottieReact
                    height="100%"
                    width="100%"
                    src="/lotties/salona.lottie"
                    loop
                    autoplay
                  />
                </div>
              </button>
              <button
                onClick={() =>
                  setSearchParams({
                    category: 'men',
                  })
                }
                className="w-full sm:w-96 relative bg-white rounded-2xl min-h-36 h-full flex flex-col justify-center"
              >
                <div className="flex items-center gap-2 p-3 md:w-3/5">
                  <h2 className="font-bold text-base md:text-lg whitespace-nowrap">
                    ویژه آقایان
                  </h2>
                </div>
                <div className="absolute end-0 w-1/2 max-w-48 top-1/2 -translate-y-1/2">
                  <img src={manBarber} height="100%" width="100%" />
                </div>
              </button>
              <button
                onClick={() =>
                  setSearchParams({
                    category: 'salons',
                  })
                }
                className="w-full sm:w-96 relative bg-white rounded-2xl min-h-36 h-full flex flex-col justify-center"
              >
                <div className="flex items-center gap-2 p-3">
                  <h2 className="font-bold text-base md:text-lg">
                    ویژه سالن‌ها
                  </h2>
                </div>
                <div className="absolute end-0 w-1/2 max-w-48 top-1/2 -translate-y-1/2">
                  <DotLottieReact
                    height="100%"
                    width="100%"
                    src="/lotties/calendar-booking.lottie"
                    loop
                    autoplay
                  />
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </TopNavLayout>
  );
};

export default Demo;
