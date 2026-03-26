import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";
import { allCards } from "../CardsDesign";
import { MoveLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const SelectCard = ({ onNext }: { onNext?: () => void }) => {
  const navigate = useNavigate();
  const [selectedCardID, setSelectedCardID] = useState<number | null>(null);

  return (
    <div>
      <p className="text-sm text-[#2D0A48] font-semibold text-center">
        برای انتخاب طرح , تصویر مورد نظرتان را لمس نمایید
      </p>
      <div className="w-full h-[600px] flex items-center -mt-8">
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
          {allCards.map((item) => (
            <SwiperSlide
              key={item.id}
              className="w-[280px] h-[520px] flex flex-col items-center justify-center bg-white rounded-2xl shadow-xl border cursor-pointer"
              onClick={() => {
                setSelectedCardID(item.id);
                localStorage.setItem("selectedCardID", item.id.toString());
              }}
            >
              <img
                src={item.sample}
                alt={item.name}
                className={`w-[280px] h-[520px] object-cover rounded-2xl shadow-xl transition-all ${
                  selectedCardID === item.id
                    ? "border-4 border-[#AA00FF]"
                    : "border-4 border-transparent"
                }`}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="w-full flex items-center justify-center gap-4 px-4">
        <button
          onClick={() => navigate("/visit-card")}
          className="w-1/3 py-3 bg-white border-2 border-[#C73A3A] text-lg text-[#C73A3A] rounded-full font-semibold"
        >
          بستن
        </button>
        <button
          disabled={!selectedCardID}
          onClick={onNext}
          className={`w-2/3 py-3 flex gap-2 items-center justify-center text-lg rounded-full font-semibold ${
            selectedCardID
              ? "bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white"
              : "bg-white text-[#999999] border-2 border-[#999999] cursor-not-allowed"
          }`}
        >
          بعدی{" "}
          <MoveLeft
            className={`${selectedCardID ? "text-white" : "text-[#999999]"}`}
          />
        </button>
      </div>
    </div>
  );
};

export default SelectCard;
