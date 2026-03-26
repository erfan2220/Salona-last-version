import { Swiper, SwiperSlide } from "swiper/react";
import JadvaNobatCard from "../../../assets/JadvalNobatCard.png";
import NobatSariiCard from "../../../assets/NobatSariiCard.png";
import NobatPishrafteCard from "../../../assets/NobatPishrafteCard.png";
import DarkhaasthaCard from "../../../assets/DarkhaasthaCard.png";
import { Link } from "react-router-dom";
import { appointmentRoutes } from "@/apps/appointment/routes";

const AppointmentSwiper = () => {
  return (
    <div className="w-full flex flex-col mt-4 items-center justify-center min-h-10">
      <div className="w-full max-w-2xl flex flex-row items-center text-[#00000099] text-xl justify-between pr-2">
        <Swiper
          spaceBetween={8}
          breakpoints={{
            320: { slidesPerView: 1.7 },
            520: { slidesPerView: 2 },
            600: { slidesPerView: 2.5 },
            800: { slidesPerView: 3.5 },
          }}
        >
          <SwiperSlide>
            <Link to={"/"}>
              <img src={JadvaNobatCard} alt="table appointment" />
            </Link>
          </SwiperSlide>

          <SwiperSlide>
            <Link to={"/"}>
              <img src={NobatSariiCard} alt="nobat sarii" />
            </Link>
          </SwiperSlide>

          <SwiperSlide>
            <Link to={`${appointmentRoutes.advanceAppointment}`}>
              <img src={NobatPishrafteCard} alt="nobat pishrafteh" />
            </Link>
          </SwiperSlide>

          <SwiperSlide>
            <Link to={`${appointmentRoutes.explore}`}>
              <img src={DarkhaasthaCard} alt="darkhast" />
            </Link>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default AppointmentSwiper;
