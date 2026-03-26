/* eslint-disable @typescript-eslint/no-unused-vars */
import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useState } from "react";
import giftCard1 from "../../assets/giftCard/giftCard1.png";
import giftCard2 from "../../assets/giftCard/giftCard2.png";
import giftCard3 from "../../assets/giftCard/giftCard3.png";
import giftCard4 from "../../assets/giftCard/giftCard4.png";
import ServicesGiftCard from "./+components/ServicesGiftCard";
import { STATIC_GIFT_CARD_TEXTS } from "@/utils/constants";
import { ChevronDown, MoveLeft, X } from "lucide-react";
import CostPicker from "../../components/MobilePicker/CostPicker";
import MobileDayPicker from "../../components/MobilePicker/MobileDayPicker";
import jalaali from "jalaali-js";
import { useNavigate } from "react-router-dom";

const amounts = [20, 100, 50];
const days = [10, 20, 30];

const banners = [
  {
    id: 1,
    banner: giftCard1,
  },
  {
    id: 2,
    banner: giftCard2,
  },
  {
    id: 3,
    banner: giftCard3,
  },
  {
    id: 4,
    banner: giftCard4,
  },
];

const GiftCard = () => {
  const navigate=useNavigate()
  const [selectedDay, setSelectedDay] = useState<number | "custom" | null>(10);
  const [customDay, setCustomDay] = useState<number | null>(null);
  const [defaultGiftCard, setDefaultGiftCard] = useState(giftCard1);
  const [selected, setSelected] = useState<number | "custom" | null | string>(
    20
  );
  const [customAmount, setCustomAmount] = useState<number | null>(null);
  const [selectedValue, setSelectedValue] = useState("");
  const [options, setOptions] = useState(STATIC_GIFT_CARD_TEXTS);
  const [isOpen, setIsOpen] = useState(false);
  const [customText, setCustomText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [selectedService, setSelectedService] = useState(
    () => localStorage.getItem("serviceTitle") || ""
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setSelectedService(localStorage.getItem("serviceTitle") || "");
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleAdd = () => {
    if (customText.trim()) {
      setOptions((prev) => [customText, ...prev]);
      setSelectedValue(customText);
      setCustomText("");
      setModalOpen(false);
      setIsOpen(false);
    }
  };

  const getExpiryDate = (daysToAdd: number) => {
    const today = new Date();
    today.setDate(today.getDate() + daysToAdd);

    const { jy, jm, jd } = jalaali.toJalaali(today);

    return `${jy}/${jm.toString().padStart(2, "0")}/${jd
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="w-full max-w-2xl items-center justify-center mx-auto mb-28">
      <div className="relative flex h-[70px] justify-center items-center">
        <div className="justify-center font-vazirmatn font-medium text-[20px] leading-[24px] mt-[10px] text-[#AA00FF] self-center">
          کارت هدیه
        </div>
      </div>
      <div className="mb-8">
        <Swiper
          spaceBetween={5}
          breakpoints={{
            320: { slidesPerView: 1.1 },
            420: { slidesPerView: 1.3 },
            480: { slidesPerView: 1.4 },
            520: { slidesPerView: 1.6 },
            580: { slidesPerView: 1.7 },
            600: { slidesPerView: 1.9 },
            650: { slidesPerView: 2.1 },
          }}
          className="h-[225px] rounded-xl"
        >
          {banners.map((banner) => (
            <SwiperSlide key={banner.id} className="relative">
              <div className="absolute">
                <img
                  src={banner.banner}
                  alt={"title"}
                  className="w-full object-contain rounded-lg filter brightness-85"
                  onClick={() => setDefaultGiftCard(banner.banner)}
                />
              </div>
              <h4 className="absolute top-[25%] right-4 bg-white rounded-full p-1 text-base font-semibold">
                {selectedValue}
              </h4>
              <p className="absolute top-[42%] right-4 bg-white rounded-full p-1 font-medium text-sm">
                برای خدمات {selectedService}
              </p>
              <p className="absolute top-[57%] right-4 bg-white rounded-full p-1 font-medium text-sm">
                {selected === "custom" && customAmount !== null
                  ? (customAmount * 1000).toLocaleString("fa-IR")
                  : typeof selected === "number"
                  ? (selected * 1000).toLocaleString("fa-IR")
                  : ""}
                {"  "} تومان
              </p>

              <p className="absolute top-[72%] right-4 bg-white rounded-full p-1 font-medium text-sm">
                معتبر تا{" "}
                {selectedDay === "custom" && customDay !== null
                  ? getExpiryDate(customDay)
                  : typeof selectedDay === "number"
                  ? getExpiryDate(selectedDay)
                  : ""}
              </p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="flex flex-col px-4 gap-7 justify-center items-center mt-9">
        <div className="relative w-full">
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-full h-[48px] px-2.5 pt-2 pb-2 text-[20px] font-[500] font-vazirmatn text-gray-900 bg-transparent rounded-full border-2 border-[#999999] cursor-pointer focus:border-[#836599]"
          >
            <span
              className={`${selectedValue ? "text-black" : "text-transparent"}`}
            >
              {selectedValue || " متن روی کارت"}
            </span>
            <div
              className={`absolute flex items-center justify-between text-[15px] font-[400] text-[#696969] bg-white duration-300 transform ${
                selectedValue
                  ? "scale-75 -translate-y-4 top-2"
                  : "scale-100 top-1/2 -translate-y-1/2"
              } right-2 px-2 pointer-events-none`}
            >
              <label>متن روی کارت</label>
            </div>
            <ChevronDown
              className="absolute left-2.5 top-3.5 inline"
              color="#AA00FF"
              size={20}
            />
          </div>
          {isOpen && (
            <div className="absolute z-50 w-full h-[229px] overflow-auto bg-white  rounded-[16px] shadow-2xl border-1 border[#F7EEFF] top-0">
              <div className="flex w-full items-center px-3 justify-center gap-2 mb-3 mt-5">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="flex w-1/3 justify-center items-center gap-1 border-2 border-[#00000066] text-[14px] h-[37px] bg-[#fcf7ff] rounded-full px-4 py-2 font-[500]"
                >
                  <X color="#00000099" size={18} />
                  <span className="text-[#000000E5] text-[16px]">بستن</span>
                </button>

                <button
                  onClick={() => setModalOpen(true)}
                  className="flex w-2/3 justify-center items-center border-2 border-[#A780C3] text-[14px] h-[37px] bg-[#FCF7FF] rounded-full px-4 py-2 font-[500]"
                >
                  <span className="text-[22px] text-[#AA00FF]">+&nbsp;</span>
                  <span className="text-[#000000E5] text-base">متن دلخواه</span>
                </button>
              </div>
              {options.map((opt, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedValue(opt);
                    setIsOpen(false);
                  }}
                  className="w-full h-[40px] px-2 pt-2 border-b-2 bg-[#fcf7ff] hover:bg-[#f7eeff] cursor-pointer text-right self-center font-[400] text-[16px]"
                >
                  {opt}
                </div>
              ))}
            </div>
          )}
        </div>
        {modalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-[60]">
            <div className="w-[358px] h-[409px] bg-white rounded-3xl p-5 flex flex-col justify-between shadow-xl">
              <div className="relative">
                <div className="text-center mt-3 text-[16px] font-[500] text-[#76558f] mb-5">
                  متن کارت هدیه
                </div>
                <button className="absolute top-0 right-0">
                  <div className="w-[44px] h-[44px] bg-gray-100 rounded-full flex items-center justify-center">
                    <X
                      className="text-gray-500"
                      onClick={() => {
                        setModalOpen(false);
                        setCustomText("");
                      }}
                    />
                  </div>
                </button>
              </div>
              <div className="w-full relative ">
                <img
                  src={defaultGiftCard}
                  className="w-[300px] h-[180px] self-center mb-3 mx-auto"
                  alt=""
                />
                <h4 className="absolute top-[23%] right-6 bg-white rounded-full p-1 text-sm font-semibold">
                  {customText}
                </h4>
                <p className="absolute top-[40%] right-6 bg-white rounded-full p-1 font-medium text-xs">
                  برای خدمات {selectedService}
                </p>
                <p className="absolute top-[55%] right-6 bg-white rounded-full p-1 font-medium text-xs">
                  {selected === "custom" && customAmount !== null
                    ? (customAmount * 1000).toLocaleString("fa-IR")
                    : typeof selected === "number"
                    ? (selected * 1000).toLocaleString("fa-IR")
                    : ""}
                  {"  "} تومان
                </p>

                <p className="absolute top-[70%] right-6 bg-white rounded-full p-1 font-medium text-xs">
                  معتبر تا {selectedDay}
                </p>
              </div>
              <input
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="متن دلخواه"
                className="w-full h-[48px] px-4 text-right border-2 border-[#ccc] rounded-full outline-none text-[16px] font-[400]"
              />
              <div className="mt-3 flex gap-4 justify-between">
                <button
                  onClick={() => {
                    setModalOpen(false);
                    setCustomText("");
                  }}
                  className="w-[107px] h-[56px] border border-[#76558f] text-[#76558f] rounded-full text-[20px] font-[500]"
                >
                  بستن
                </button>
                <button
                  disabled={!customText.trim()}
                  onClick={handleAdd}
                  className={`w-[203px] h-[56px] text-[20px] font-[500] rounded-full text-white ${
                    customText.trim()
                      ? "bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white"
                      : "bg-[#e9bfff] cursor-not-allowed"
                  }`}
                >
                  افزودن
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="w-full mt-5 mb-7">
          <div className="relative mb-7 w-full">
            <div className="h-[2px] bg-[#e5e5e5] w-full"></div>
            <div className="absolute -top-4 right-8 bg-white px-2 font-vazirmatn font-bold text-[16px] text-[#2d004d]">
              مبلغ
            </div>
          </div>

          <div className="flex gap-3 mt-5">
            <CostPicker
              value={
                selected === "custom" && customAmount
                  ? customAmount.toString()
                  : null
              }
              onChange={(newValue) => {
                const value = parseInt(newValue);
                setCustomAmount(value);
                setSelected("custom");
              }}
            />

            {amounts.map((amount) => (
              <button
                key={amount}
                onClick={() => setSelected(amount)}
                className={`w-[78px] h-[78px] rounded-[8px] border font-vazirmatn font-[500] text-[24px] flex flex-col items-center justify-center shadow-sm
      ${
        selected === amount
          ? "bg-gradient-to-b from-[#f5dfff] to-white text-[#b100e8] border-[#d8a5ff] shadow-[0_4px_8px_0_rgba(209,138,255,0.5)]"
          : "bg-white text-[#2d004d] border-[#f0e8ff]"
      }`}
              >
                <span className="font-bold">{amount}</span>
                <span className="text-[16px]">تومان</span>
              </button>
            ))}
          </div>
        </div>

        <div className="w-full">
          <div className="relative mb-7 w-full">
            <div className="h-[2px] bg-[#e5e5e5] w-full"></div>
            <div className="absolute -top-4 right-8 bg-white px-2 font-vazirmatn font-bold text-[16px] text-[#2d004d]">
              تعداد روزهای اعتبار
            </div>
          </div>

          <div className="flex gap-3 mt-5">
            <MobileDayPicker
              value={
                selectedDay === "custom" && customDay
                  ? customDay.toString()
                  : selectedDay?.toString() || "10"
              }
              onChange={(newValue) => {
                const dayValue = parseInt(newValue);
                setCustomDay(dayValue);
                setSelectedDay("custom");
              }}
            />

            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`w-[78px] h-[78px] rounded-[8px] border font-vazirmatn font-[500] text-[24px] flex flex-col items-center justify-center shadow-sm
                ${
                  selectedDay === day
                    ? "bg-gradient-to-b from-[#f5dfff] to-white text-[#b100e8] border-[#d8a5ff] shadow-[0_4px_8px_0_rgba(209,138,255,0.5)]"
                    : "bg-white text-[#2d004d] border-[#f0e8ff]"
                }`}
              >
                <span className="font-bold">{day}</span>
                <span className=" text-[16px]">روز</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mt-12 w-full px-4">
        <div className="h-[2px] bg-[#e5e5e5] w-full"></div>
        <div className="absolute -top-4 right-8 bg-white px-2 font-vazirmatn font-bold text-[16px] text-[#2d004d]">
          خدمات
        </div>
        <ServicesGiftCard
          selectedService={selectedService}
          setSelectedService={setSelectedService}
        />
      </div>

      <div className="fixed max-w-2xl mx-auto w-full bottom-0 gap-4 right-0 left-0 p-4 flex justify-between items-center z-50">
        <button 
        onClick={()=>navigate('/')}
        className="w-1/3 text-red-600 border-2 border-red-700 px-4 py-2 rounded-full h-[56px] bg-white font-vazirmatn font-[500] text-[20px]">
          انصراف
        </button>
        <button className="w-2/3 h-[56px] px-4 py-2 rounded-full font-vazirmatn font-[500] text-[20px] text-white flex items-center justify-center gap-2 bg-gradient-to-b from-[#e7e0ea] to-[#AA00FF]">
          اشتراک گذاری
          <MoveLeft color="white" size={20} />
        </button>
      </div>
    </div>
  );
};

export default GiftCard;
