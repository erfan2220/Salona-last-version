import { useGetBannerEvents } from "../../services/Explore";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Autoplay } from "swiper/modules";
import { Link, useNavigate } from "react-router-dom";
import happyGirl from "../../assets/happyGirl.svg";
import bgBanner from "../../assets/bg-banner.png";
interface Banner {
  image: string;
  link: string;
}

const BannerSwiper = () => {
  const { data: banners, isLoading, isError } = useGetBannerEvents();
  const navigate = useNavigate();
  return (
    <div>
      <div className=" mt-2  h-[160px] rounded-[16px] flex flex-row gap-4 sm:gap-12 items-center justify-center bg-cover bg-center bg-no-repeat">
        <div className="w-full max-w-2xl">
          {isLoading ? (
            <div>در حال بارگذاری...</div>
          ) : isError ? (
            <div>خطا در دریافت بنرها</div>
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
              {/* first slide-rose */}
              <SwiperSlide>
                <div
                  className="mx-2 relative h-[160px] w-[calc(100%-16px)] sm:h-40 rounded-[16px] flex flex-row gap-4 sm:gap-12 items-center justify-start bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${bgBanner})` }}
                >
                  <div className="pr-4 xs:pr-6">
                    <p
                      className="text-[#2D0A48] text-lg pr-3"
                      data-aos="fade-down"
                    >
                      رُز در خدمت شما
                    </p>
                    <div className="xs:w-[150px]  mt-4">
                      <button
                        className="border-2 p-0 xs:pl-2 text-sm text-[#2D0A48] border-[#F7EEFF] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#F3E2FF80] to-[#F3E2FF] w-full h-9 rounded-2xl"
                        onClick={() => navigate("/rose-assistant")}
                      >
                        دریافت گزارش کار
                      </button>
                    </div>
                  </div>
                  <img
                    src={happyGirl}
                    alt="happy girl"
                    className="h-[180px] absolute top-0 left-7 z-1000"
                    data-aos="fade-down"
                  />
                </div>
              </SwiperSlide>

              {/* slide from database */}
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
    </div>
  );
};

export default BannerSwiper;
