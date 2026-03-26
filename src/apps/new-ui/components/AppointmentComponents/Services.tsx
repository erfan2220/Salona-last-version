import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import nailIcon from "../../assets/appointment/nail.svg";
import searchIcon from "../../assets/appointment/Search.svg";
import microphoneIcon from "../../assets/appointment/microphone.svg";
import { useState, useMemo, useEffect } from "react";
import { useGetUserInfo } from "@/apps/new-ui/services/User";
import AddService from "../../pages/AddService/AddService";

const Services = () => {
  const { data: userInfo } = useGetUserInfo();
  const [selectedSlideIndex, setSelectedSlideIndex] = useState<number | null>(
    null
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddServiceOpen, setIsAddServiceOpen] = useState(false);
  const [selectedSlideTitle, setSelectedSlideTitle] = useState(
    () => localStorage.getItem("serviceTitle") || ""
  );

  const allServices = userInfo?.current_user?.services || [];

  // ===save in local storage===
  useEffect(() => {
    localStorage.setItem("serviceTitle", selectedSlideTitle);
  }, [selectedSlideTitle]);

  //  ====search===
  const filteredServices = useMemo(() => {
    return allServices.filter((service) =>
      service.toLowerCase().includes(searchTerm.trim().toLowerCase())
    );
  }, [allServices, searchTerm]);

  const handleServiceClick = (service: string) => {
    const originalIndex = allServices.indexOf(service);
    setSelectedSlideIndex(originalIndex);
    setSelectedSlideTitle(service);
  };

  return (
    <div>
      {/* Search Section */}
      <div className="w-full px-4 flex gap-2 mt-8 z-20">
        <div className="relative w-2/3">
          <img
            src={searchIcon}
            alt="search icon"
            className="w-[22px] h-[22px] absolute right-2 top-2"
          />
          <img
            src={microphoneIcon}
            alt="microphone icon"
            className="w-[22px] h-[22px] absolute left-2 top-2"
          />
          <input
            type="text"
            placeholder="جستجو"
            className="w-full bg-[#7878801F] py-2 rounded-full px-10 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div
          onClick={() => setIsAddServiceOpen(true)}
          className="w-1/3 flex gap-1 items-center justify-center border-2 border-[#A780C3] rounded-full cursor-pointer"
        >
          <p className="text-[#AA00FF] font-bold text-2xl">+</p>
          <p className="text-xs xs:text-sm text-[#000000E5] font-semibold">
            افزودن خدمات
          </p>
        </div>
      </div>

      {/* Services Swiper */}
      <div className="mt-8">
        <Swiper
          modules={[Navigation, Autoplay]}
          loop={false}
          autoplay={
            filteredServices.length > 0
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
          {filteredServices.length > 0 ? (
            filteredServices.map((service, index) => (
              <SwiperSlide key={index}>
                <div
                  className={`w-32 h-36 border-2 flex flex-col items-center justify-center rounded-xl cursor-pointer ${
                    selectedSlideIndex === allServices.indexOf(service)
                      ? "border-[#AA00FF66] bg-[#F7EEFF] text-[#2D0A48]"
                      : "border-[#F7EEFF] bg-white text-[#76558F]"
                  }`}
                  onClick={() => handleServiceClick(service)}
                >
                  <img src={nailIcon} alt="nail icon" />
                  <p>{service}</p>
                </div>
              </SwiperSlide>
            ))
          ) : (
            <div className="w-full text-center py-8">
              <p className="text-gray-500">
                {searchTerm ? "نتیجه‌ای یافت نشد" : "خدماتی وجود ندارد"}
              </p>
            </div>
          )}
        </Swiper>

        {isAddServiceOpen && (
          <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
            <div className="relative bg-white w-[95%] max-w-lg max-h-[600px] rounded-2xl p-4 overflow-y-scroll">
              <div
                onClick={() => setIsAddServiceOpen(false)}
                className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
              >
                X
              </div>
              <AddService onclick={() => setIsAddServiceOpen(false)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
