import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import giftCard1 from "../../assets/giftCart1.png";
import giftCard2 from "../../assets/giftCart2.png";
import giftCard3 from "../../assets/giftCart3.png";
import giftCard4 from "../../assets/giftCart4.png";
import giftCardIcon from "../../assets/giftCartIcon.svg";
import arrowLeft from "../../assets/arrowleft.svg";
import { useNavigate } from "react-router-dom";

const GiftCards = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-col mt-12 items-center justify-center min-h-10">
      <div className="w-full max-w-2xl flex flex-col pr-2">
        {/* ===== */}
        <div className="flex justify-between items-center mb-2 pl-2">
          <div className="w-full flex gap-2 items-center justify-start">
            <img src={giftCardIcon} alt="giftCard Icon" className="w-7 h-7" />
            <p
              className="text-[#76558F] text-xl cursor-pointer"
              onClick={() => navigate("/giftcard")}
            >
              کارت هدیه
            </p>
          </div>

          <Link
            to={"/giftcard"}
            className="w-full flex gap-1 items-center justify-end"
          >
            <p className="text-[#2D0A48] text-base">همه</p>
            <img src={arrowLeft} alt="arrow Icon" className="w-3 h-3" />
          </Link>
        </div>

        {/* === */}
        <div className="w-full flex flex-row items-center justify-between">
          <Swiper
            spaceBetween={2}
            breakpoints={{
              320: { slidesPerView: 1.6 },
              350: { slidesPerView: 1.8 },
              390: { slidesPerView: 1.9 },
              420: { slidesPerView: 2.1 },
              470: { slidesPerView: 2.25 },
              500: { slidesPerView: 2.4 },
              550: { slidesPerView: 2.65 },
              600: { slidesPerView: 2.95 },
              700: { slidesPerView: 3.2 },
              750: { slidesPerView: 3.4 },
            }}
          >
            <SwiperSlide>
              <img src={giftCard1} alt="gift card1" />
            </SwiperSlide>

            <SwiperSlide>
              <img src={giftCard2} alt="gift card2" />
            </SwiperSlide>

            <SwiperSlide>
              <img src={giftCard3} alt="gift card1" />
            </SwiperSlide>

            <SwiperSlide>
              <img src={giftCard4} alt="gift card2" />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default GiftCards;
