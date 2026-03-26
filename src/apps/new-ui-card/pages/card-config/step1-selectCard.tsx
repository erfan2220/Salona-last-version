import { useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";
import { CardsCategoryEnum } from "@card/utils/enums";
import { artistCardsNames, salonCardsNames } from "@card/data/card-names";
import { demoCardsImages } from "@card/data/demo-cards-images";

type Props = {
  isArtistMode: boolean;
  type: number;
  selectCardType: (cardId: number) => void;
};

const Step1SelectCard = ({ isArtistMode, type, selectCardType }: Props) => {
  // انتخاب لیست کارت‌ها
  const cards = useMemo(() => {
    return isArtistMode
      ? {
          list: artistCardsNames.sort((a, b) => {
            if (a.type < b.type) return 1;
            if (a.type > b.type) return -1;
            return 0;
          }),
          enum: CardsCategoryEnum.artistCards,
        }
      : { list: salonCardsNames, enum: CardsCategoryEnum.salonCards };
  }, [isArtistMode]);

  return (
    <div className="container mx-auto my-10 flex flex-col items-center justify-center gap-6">
      <p className="text-sm text-[#2D0A48] font-semibold text-center -mt-16">
        برای انتخاب تم، تصویر مورد نظرتان را لمس نمایید
      </p>

      <div className="w-full h-[700px] flex items-center ">
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          loop={true}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 200,
            modifier: 2,
            slideShadows: false,
          }}
          modules={[EffectCoverflow]}
          className="w-full max-w-xl"
        >
          {cards.list.map(({ name, id }) => (
            <SwiperSlide
              key={id}
              className="w-[300px] h-[700px] flex flex-col items-center justify-center bg-white rounded-2xl shadow-xl border cursor-pointer"
              onClick={() => selectCardType(id)}
            >
              <img
                src={demoCardsImages[cards.enum][id]}
                alt={name}
                className={`w-[300px] h-[650px] object-fill rounded-2xl shadow-xl transition-all duration-300 ${
                  type === id
                    ? "border-4 border-[#AA00FF]"
                    : "border-4 border-transparent"
                }`}
              />
              <p
                className={`mt-2 text-lg font-semibold ${
                  type === id ? "text-[#AA00FF]" : "text-gray-700"
                }`}
              >
                {name}
              </p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Step1SelectCard;
