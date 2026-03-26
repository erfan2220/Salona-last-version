import { useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Pagination } from "swiper/modules";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { SwiperOptions } from "swiper/types";
import makeupArtistGirl from "../../assets/makeupArtistGirl.png";
import venusIcon from "../../assets/venusIcon.svg";
import marsIcon from "../../assets/marsIcon.svg";
import forMen from "../../assets/men.png";
import { artistCardsNames, salonCardsNames } from "../../data/card-names";
import salonIcon from "../../assets/salonIcon.svg";
import makeupSalon from "../../assets/salons.png";
import TopNavLayout from "../../layouts/TopNavLayout";
import cardRoutes from "@/apps/card/routes";
import { demoCardsImages } from "../../data/demo-cards-images";
import { CardsCategoryEnum } from "../../utils/enums";

const sliderProps: SwiperOptions = {
  slidesPerView: 1,
  grid: { rows: 2, fill: "row" },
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
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCardsCat = searchParams.get("category");
  const cardsList = useMemo(
    () =>
      selectedCardsCat === "women"
        ? artistCardsNames.filter((item) => item.type === "woman")
        : selectedCardsCat === "men"
        ? artistCardsNames.filter((item) => item.type === "man")
        : selectedCardsCat === "salons"
        ? salonCardsNames
        : [],
    [selectedCardsCat]
  );
  return (
    <TopNavLayout>
      <div className="container mx-auto min-h-screen flex flex-col items-center justify-between pt-24 px-4">
        <div className="w-full max-w-3xl items-center justify-center mx-auto pb-28">
          <div className="relative h-[70px] justify-center items-center px-4">
            <div className="fixed z-[1000] bg-white top-0 right-0 left-0 justify-center pb-4 font-vazirmatn font-medium text-[20px] leading-[24px] pt-8 text-center text-[#AA00FF] self-center">
              کارت ویزیت آنلاین
            </div>
          </div>

          {/* ======================== */}
          <div className="flex-1 w-full max-w-screen-xl flex flex-col gap-8 -mt-16 items-center justify-start px-2">
            {selectedCardsCat ? (
              <Swiper className="size-full !pb-16" dir="rtl" {...sliderProps}>
                {cardsList.map(({ name, id }) => (
                  <SwiperSlide key={id}>
                    <Link
                      to={(selectedCardsCat === "salons"
                        ? cardRoutes.demo_salonCards_cardId
                        : cardRoutes.demo_artistCards_cardId
                      ).replace(":cardId", `${id}`)}
                      className="flex flex-col gap-3 h-72 sm:h-96 select-none"
                    >
                      <div
                        className="flex-1 bg-gray-200 shadow-lg rounded-lg bg-cover bg-top hover:bg-bottom transition-all duration-500 cursor-pointer"
                        style={{
                          backgroundImage:
                            selectedCardsCat === "salons"
                              ? `url('${
                                  demoCardsImages[CardsCategoryEnum.salonCards][
                                    id
                                  ]
                                }')`
                              : `url('${
                                  demoCardsImages[
                                    CardsCategoryEnum.artistCards
                                  ][id]
                                }')`,
                        }}
                      ></div>
                      <div className=" text-white text-xl text-center p-3 rounded-tl-2xl rounded-br-2xl">
                        {name}
                      </div>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-8 text-lg text-[#2D0A48] font-semibold">
                <button
                  onClick={() =>
                    setSearchParams({
                      category: "women",
                    })
                  }
                  className="w-full border-2 border-[#0000001A] shadow-md rounded-2xl flex items-center justify-between pr-4 h-[140px]"
                >
                  <img src={venusIcon} alt="venusIcon" />
                  <p>ویژه‌ی خانم‌ها</p>
                  <img
                    src={makeupArtistGirl}
                    alt="makeupArtistGirl"
                    className=" h-[140px]"
                  />
                </button>
                <button
                  onClick={() =>
                    setSearchParams({
                      category: "men",
                    })
                  }
                  className="w-full border-2 border-[#0000001A] shadow-md rounded-2xl flex items-center justify-between pr-4 h-[140px]"
                >
                  <img src={marsIcon} alt="marsIcon" />
                  <p>ویژه‌ی آقایان</p>
                  <img src={forMen} alt="forMen" className=" h-[140px]" />
                </button>
                <button
                  onClick={() =>
                    setSearchParams({
                      category: "salons",
                    })
                  }
                  className="w-full border-2 border-[#0000001A] shadow-md rounded-2xl flex items-center justify-between pr-4 h-[140px]"
                >
                  <img src={salonIcon} alt="salonIcon" />
                  <p>ویژه‌ی سالن‌ها</p>
                  <img
                    src={makeupSalon}
                    alt="makeupSalon"
                    className=" h-[140px]"
                  />
                </button>
              </div>
            )}
          </div>
        </div>
        {/* ===================================== */}
        <div className="fixed z-[1000] flex items-center gap-4 bottom-4 right-0 left-0 mx-auto max-w-3xl px-4">
          <button
            onClick={() => navigate("/")}
            className="text-center text-[#76558F] text-base font-semibold w-full border-2 border-[#A780C3] bg-white rounded-full py-3"
          >
            بستن
          </button>
          <button
            onClick={() => navigate("/card/my-cards")}
            className="text-center text-white text-base font-semibold w-full  bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] rounded-full py-3"
          >
            کارت‌های ویزیت
          </button>
        </div>
      </div>
    </TopNavLayout>
  );
};

export default Demo;
