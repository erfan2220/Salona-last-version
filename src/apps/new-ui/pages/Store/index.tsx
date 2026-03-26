import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import arrowLeft from "../../assets/arrowleft.svg";
import shopIcon from "../../assets/shopIcon.svg";

const Store = () => {
  return (
    <div className="w-full flex flex-col mt-12 items-center justify-center min-h-10">
      <div className="w-full max-w-2xl flex flex-col pr-2">
        {/* ===== */}
        <div className="flex justify-between items-center mb-2 pl-2">
          <div className="w-full flex gap-2 items-center justify-start">
            <img src={shopIcon} alt="giftCard Icon" className="w-7 h-7" />
            <p className="text-[#76558F] text-xl">فروشگاه</p>
          </div>

          <Link to={"/"} className="w-full flex gap-1 items-center justify-end">
            <p className="text-[#2D0A48] text-base">همه</p>
            <img src={arrowLeft} alt="arrow Icon" className="w-3 h-3" />
          </Link>
        </div>

        {/* === */}
        <div className="w-full">
          <Swiper
            spaceBetween={5}
            breakpoints={{
              320: { slidesPerView: 1.2 },
              350: { slidesPerView: 1.3 },
              390: { slidesPerView: 1.45 },
              420: { slidesPerView: 1.6 },
              470: { slidesPerView: 1.75 },
              500: { slidesPerView: 1.9 },
              550: { slidesPerView: 2.1 },
              600: { slidesPerView: 2.2 },
              650: { slidesPerView: 2.4 },
              700: { slidesPerView: 2.5 },
            }}
          >
            <SwiperSlide>
              <Link to={"/"}>
                <div className="w-[250px] h-[160px] text-[#000000DE] bg-[#F2F2F2] text-sm text-center pt-4 rounded-xl">
                  خرید
                </div>
              </Link>
            </SwiperSlide>

            <SwiperSlide>
              <Link to={"/"}>
                <div className="w-[250px] h-[160px] text-[#000000DE] bg-[#F2F2F2] text-sm text-center pt-4 rounded-xl">
                  خرید
                </div>
              </Link>
            </SwiperSlide>

            <SwiperSlide>
              <Link to={"/"}>
                <div className="w-[250px] h-[160px] text-[#000000DE] bg-[#F2F2F2] text-sm text-center pt-4 rounded-xl">
                  خرید
                </div>
              </Link>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default Store;
