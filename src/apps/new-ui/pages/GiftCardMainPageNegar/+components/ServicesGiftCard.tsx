import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import nailIcon from "../../../assets/appointment/nail.svg";
import searchIcon from "../../../assets/appointment/Search.svg";
import microphoneIcon from "../../../assets/appointment/microphone.svg";
import { useState, useMemo, useEffect } from "react";
import { useGetUserInfo } from "@/apps/new-ui/services/User";
import { useLocation } from "react-router-dom";

declare global {
  interface Window {
    webkitSpeechRecognition: SpeechRecognition;
  }
}

type SpeechRecognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onresult: (event: any) => void;
};

type Props = {
  selectedService: string;
  setSelectedService: (service: string) => void;
};

const ServicesGiftCard = ({ selectedService, setSelectedService }: Props) => {
  const { data: userInfo } = useGetUserInfo();
  const [selectedSlideIndex, setSelectedSlideIndex] = useState<number | null>(
    null
  );
  const [searchTerm, setSearchTerm] = useState("");

  const location = useLocation();

  const allServices = userInfo?.current_user?.services || [];

  // ===save in local storage===
  useEffect(() => {
    localStorage.setItem("serviceTitle", selectedService);
  }, [selectedService]);

  // ====reset when left the advance turn====
  useEffect(() => {
    return () => {
      if (!location.pathname.includes("/giftcard")) {
        localStorage.removeItem("serviceTitle");
      }
    };
  }, [location.pathname]);

  //  ====search===
  const filteredServices = useMemo(() => {
    return allServices.filter((service) =>
      service.toLowerCase().includes(searchTerm.trim().toLowerCase())
    );
  }, [allServices, searchTerm]);

  const handleServiceClick = (service: string) => {
    const originalIndex = allServices.indexOf(service);
    setSelectedSlideIndex(originalIndex);
    // setSelectedSlideTitle(service);
    setSelectedService(service);
  };

  const handleVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("مرورگر شما از گفتار پشتیبانی نمی‌کند");
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = "fa-IR";
    recognition.interimResults = false;

    // recognition.onstart = () => setListening(true);
    // recognition.onend = () => setListening(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchTerm(transcript);
    };

    recognition.start();
  };

  return (
    <div>
      {/* Search Section */}
      <div className="w-full flex gap-2 mt-8 z-20">
        <div className="relative w-full">
          <img
            src={searchIcon}
            alt="search icon"
            className="w-[22px] h-[22px] absolute right-2 top-2"
          />
          <img
            src={microphoneIcon}
            alt="microphone icon"
            className="w-[22px] h-[22px] absolute left-2 top-2"
            onClick={handleVoiceSearch}
          />
          <input
            type="text"
            placeholder="جستجو"
            className="w-full bg-[#7878801F] py-2 rounded-full px-10 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* <div className="w-1/3 flex gap-1 items-center justify-center border-2 border-[#A780C3] rounded-full cursor-pointer">
          <p className="text-[#AA00FF] font-bold text-2xl">+</p>
          <p className="text-xs xs:text-sm text-[#000000E5] font-semibold">
            افزودن خدمات
          </p>
        </div> */}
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
      </div>
    </div>
  );
};

export default ServicesGiftCard;
