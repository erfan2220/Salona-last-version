import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import nailIcon from "../../assets/appointment/nail.svg";
import { useState, useEffect } from "react";
import { useGetUserInfo } from "@/apps/new-ui/services/User";

const ServiceEditCustomer = ({ enable }: { enable: boolean }) => {
  const { data: userInfo } = useGetUserInfo();
  const [serviceTitleEdit, setServiceTitleEdit] = useState<string>("");
  const [selectedSlideIndex, setSelectedSlideIndex] = useState<number | null>(
    null
  );

  const allServices = userInfo?.current_user?.services || [];

  // ===save in local storage===
  useEffect(() => {
    localStorage.setItem("serviceTitleEdit", serviceTitleEdit);
  }, [serviceTitleEdit]);

  const handleServiceClick = (service: string) => {
    const originalIndex = allServices.indexOf(service);
    setSelectedSlideIndex(originalIndex);
    setServiceTitleEdit(service);
  };

  return (
    <div>
      {/* Services Swiper */}
      <div className="mt-8">
        <Swiper
          modules={[Navigation, Autoplay]}
          loop={false}
          autoplay={
            allServices.length > 0
              ? {
                  delay: 5000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: false,
                }
              : false
          }
          spaceBetween={5}
          breakpoints={{
            320: { slidesPerView: 2 },
            350: { slidesPerView: 2.2 },
            390: { slidesPerView: 2.5 },
            420: { slidesPerView: 2.7 },
            470: { slidesPerView: 2.9 },
            500: { slidesPerView: 3.1 },
            520: { slidesPerView: 3.3 },
            550: { slidesPerView: 3.5 },
            570: { slidesPerView: 3.8 },
            600: { slidesPerView: 3.9 },
            650: { slidesPerView: 4 },
          }}
        >
          {allServices.length > 0 &&
            allServices.map((service, index) => (
              <SwiperSlide key={index}>
                <div
                  className={`w-32 h-36 border-2 flex flex-col items-center justify-center rounded-xl cursor-pointer ${
                    selectedSlideIndex === allServices.indexOf(service) &&
                    enable
                      ? "border-[#AA00FF66] bg-[#F7EEFF] text-[#2D0A48]"
                      : "border-[#F7EEFF] bg-white text-[#76558F]"
                  }`}
                  onClick={() => {
                    if (enable) {
                      handleServiceClick(service);
                    }
                  }}
                >
                  <img src={nailIcon} alt="nail icon" />
                  <p>{service}</p>
                </div>
              </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ServiceEditCustomer;
