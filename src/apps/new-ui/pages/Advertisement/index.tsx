import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation } from "swiper/modules";
import { Autoplay } from "swiper/modules";
import { useGetBannerStore } from "../../services/Explore";

interface Banner {
  image: string;
  link: string;
}

const Advertisement = () => {
  const { data: banners, isLoading, isError } = useGetBannerStore();

  return (
    <div className="w-full flex flex-col mt-8 items-center justify-center min-h-10">
      <div className="w-full max-w-2xl flex flex-row items-center text-[#00000099] text-xl justify-between pr-2">
        {isLoading ? (
          <p>در حال بارگذاری</p>
        ) : isError ? (
          <p>خطا در دریافت بنرها</p>
        ) : (
          <Swiper
            modules={[Navigation, Autoplay]}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            spaceBetween={5}
            breakpoints={{
              320: { slidesPerView: 1 },
              350: { slidesPerView: 1 },
              390: { slidesPerView: 1 },
              420: { slidesPerView: 1 },
              470: { slidesPerView: 1.3 },
              500: { slidesPerView: 1.35 },
              520: { slidesPerView: 1.4 },
              550: { slidesPerView: 1.5 },
              570: { slidesPerView: 1.6 },
              600: { slidesPerView: 1.75 },
              650: { slidesPerView: 1.9 },
            }}
          >
            {(banners as Banner[])?.map((banner, index) => (
              <SwiperSlide key={index}>
                <Link to={banner.link || "/"}>
                  <div className="w-[calc(100%-16px)] h-[160px] rounded-xl overflow-hidden mr-2">
                    <img
                      src={banner.image}
                      alt={`eventBanner ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </div>
  );
};

export default Advertisement;

