import { useEffect, useMemo, useState } from "react";
import defaultPhoto from "../../../../assets/appointment/addCustomerPhoto.svg";
import { Eye, Image, MoveLeft, Plus } from "lucide-react";
import cities from "../../../../constant/cities.json";
import searchIcon from "../../../../assets/appointment/Search.svg";
import microphoneIcon from "../../../../assets/appointment/microphone.svg";
import emptyTick from "../../../../assets/appointment/emptyTick.svg";
import tick from "../../../../assets/appointment/tick.svg";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { physicalCards } from "../CardsDesign";
import LocationPicker from "@/apps/new-ui/components/Map/Map";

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

// هوک کمکی برای localStorage
function useLocalStorageState<T>(key: string, defaultValue: T) {
  const [state, setState] = useState<T>(() => {
    if (typeof window === "undefined") return defaultValue;
    try {
      const stored = localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // خطای احتمالی ignore
    }
  }, [key, state]);

  return [state, setState] as const;
}

const Information = ({ onNext }: { onNext?: () => void }) => {
  const navigate = useNavigate();
  const [salonName, setSalonName] = useLocalStorageState(
    "salonNameDesignCard",
    ""
  );
  const [phoneNumber, setPhoneNumber] = useLocalStorageState(
    "phoneNumberDesignCard",
    ""
  );
  const [cardNumber, setCardNumber] = useLocalStorageState(
    "cardNumberDesignCard",
    ""
  );
  const [introduceText, setIntroduceText] = useLocalStorageState(
    "introduceTextDesignCard",
    ""
  );
  const [isProvinceSelected, setIsProvinceSelected] = useLocalStorageState(
    "isProvinceSelectedDesignCard",
    false
  );
  const [isCitySelected, setIsCitySelected] = useLocalStorageState(
    "isCitySelectedDesignCard",
    false
  );
  const [searchTerm, setSearchTerm] = useLocalStorageState(
    "searchTermDesignCard",
    ""
  );
  const [searchTermCity, setSearchTermCity] = useLocalStorageState(
    "searchTermCityDesignCard",
    ""
  );
  const [address, setAddress] = useLocalStorageState("addressDesignCard", "");
  const [telegram, setTelegram] = useLocalStorageState(
    "telegramDesignCard",
    ""
  );
  const [instagram, setInstagram] = useLocalStorageState(
    "instagramDesignCard",
    ""
  );
  const [whatsUp, setWhatsUp] = useLocalStorageState("whatsUpDesignCard", "");
  const [selectedPhysicalCardID, setSelectedPhysicalCardID] =
    useLocalStorageState("selectedPhysicalCardIDDesignCard", 0);
  const [isChecked, setIsChecked] = useLocalStorageState(
    "isCheckedDesignCard",
    false
  );
  const [isPhysicalCardOpen, setIsPhysicalCardOpen] = useLocalStorageState(
    "isPhysicalCardOpenDesignCard",
    false
  );
  const [selectedProvince, setSelectedProvince] = useState("استان");
  const [selectedCity, setSelectedCity] = useState("شهر");

  const provinces = [...new Set(cities.map((c) => c.provinceName))].map(
    (p) => ({
      label: p,
      value: p,
    })
  );

  const citiesByProvince = useMemo(() => {
    if (!selectedProvince || selectedProvince === "استان") {
      return [];
    }

    return cities
      .filter((c) => c.provinceName === selectedProvince)
      .map((c) => c.cityName)
      .filter((v, i, a) => a.indexOf(v) === i)
      .map((city) => ({ label: city, value: city }));
  }, [selectedProvince, cities]);

  const filteredProvinces = useMemo(() => {
    if (searchTerm.trim() === "") {
      return provinces;
    }
    return provinces.filter((province) =>
      province.value.includes(searchTerm.trim())
    );
  }, [searchTerm, provinces]);

  const filteredCities = useMemo(() => {
    if (searchTermCity.trim() === "") {
      return citiesByProvince;
    }
    return citiesByProvince.filter((city) =>
      city.label.includes(searchTermCity.trim())
    );
  }, [searchTermCity, citiesByProvince]);

  const handleVoiceSearchCity = () => {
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
      setSearchTermCity(transcript);
    };

    recognition.start();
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
    <div className="">
      <div className="relative mb-7 w-full">
        <div className="h-[2px] bg-[#e5e5e5] w-full"></div>
        <div className="absolute -top-4 right-8 bg-white px-2 font-vazirmatn font-bold text-[16px] text-[#2d004d]">
          اطلاعات فردی
        </div>
      </div>
      {/* =============================== */}
      <div className="relative mb-6 w-full px-4">
        <input
          value={salonName}
          onChange={(e) => setSalonName(e.target.value)}
          type="text"
          className="w-full bg-white text-sm rounded-full h-12 border-2 border-[#999999] px-4"
          placeholder="نام سالن *"
        />
        {salonName !== "" && (
          <div className="absolute -top-3 right-8 bg-white px-2 font-vazirmatn font-semibold text-sm text-[#2d004d]">
            نام سالن
          </div>
        )}
      </div>
      {/* =============================== */}
      <div className="relative mb-6 w-full px-4">
        <input
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          type="text"
          className="w-full bg-white text-sm rounded-full h-12 border-2 border-[#999999] px-4"
          placeholder="شماره تلفن ثابت (به همراه کد)"
        />
        {phoneNumber !== "" && (
          <div className="absolute -top-3 right-8 bg-white px-2 font-vazirmatn font-semibold text-sm text-[#2d004d]">
            شماره تلفن ثابت
          </div>
        )}
      </div>
      {/* =============================== */}
      <div className="relative mb-6 w-full px-4">
        <input
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          type="text"
          className="w-full bg-white text-sm rounded-full h-12 border-2 border-[#999999] px-4"
          placeholder="شماره کارت"
        />
        {cardNumber !== "" && (
          <div className="absolute -top-3 right-8 bg-white px-2 font-vazirmatn font-semibold text-sm text-[#2d004d]">
            شماره کارت
          </div>
        )}
      </div>
      {/* =============================== */}
      <div className="relative mb-6 w-full px-4">
        <textarea
          value={introduceText}
          onChange={(e) => setIntroduceText(e.target.value)}
          maxLength={200}
          className="w-full bg-white text-sm rounded-xl min-h-[100px] border-2 border-[#999999] px-4 py-2"
          placeholder="متن معرفی ( حداکثر 200 حرف )"
        />
        {introduceText !== "" && (
          <div className="absolute -top-3 right-4 bg-white px-2 font-vazirmatn font-semibold text-sm text-[#2d004d]">
            متن معرفی
          </div>
        )}
        <div className="text-xs text-gray-500 mt-1 text-left">
          {introduceText.length}/200
        </div>
      </div>

      {/* =============================== */}
      <div className="relative mb-8 w-full">
        <div className="h-[2px] bg-[#e5e5e5] w-full"></div>
      </div>
      {/* =============================== */}
      <div className="relative mb-7 w-full">
        <div className="h-[2px] bg-[#e5e5e5] w-full"></div>
        <div className="absolute -top-4 right-8 bg-white px-2 font-vazirmatn font-bold text-[16px] text-[#2d004d]">
          کارت ویزیت
        </div>
      </div>
      {/* =============================== */}
      <p className=" bg-white px-4 mb-2 font-bold text-sm text-[#2d004d]">
        تصویر پروفایل
      </p>
      <div>
        <img src={defaultPhoto} alt="defaultPhoto" className=" px-4" />
      </div>
      {/* =============================== */}
      <div className="px-4 mt-8">
        <p className=" bg-white px-2 mb-2 font-bold text-sm text-[#2d004d]">
          تصویر بنر
        </p>
        <div className="bg-[#00000066] w-full rounded-2xl h-40 flex items-center justify-center relative">
          <Image color="#7f7487" size={65} />
          <Plus
            color="white"
            size={60}
            className="absolute top-1/3 right-[42%] sm:right-[45%]"
          />
        </div>
      </div>
      {/* =============================== */}
      <div
        onClick={() => setIsChecked(!isChecked)}
        className="px-4 mt-8 flex items-center gap-2"
      >
        {isChecked ? (
          <img src={tick} alt="tick" />
        ) : (
          <img src={emptyTick} alt="emptyTick" />
        )}
        <p className="text-[#76558F] font-medium">
          میخواهم کارت ویزیت فیزیکی نیز داشته باشم
        </p>
      </div>
      {/* =============================== */}
      {isChecked && (
        <div className="w-full">
          <div className="px-4 mt-4 font-semibold text-sm text-[#2D0A48] flex items-center justify-center text-center gap-2">
            برای انتخاب , تصویر مورد نظرتان را لمس نمایید
          </div>
          {/* =============================== */}
          <div className="w-full  flex flex-row items-center justify-around gap-4 mt-4">
            <Swiper
              className="w-full h-[350px] px-4"
              spaceBetween={20}
              breakpoints={{
                320: { slidesPerView: 1.2 },
                350: { slidesPerView: 1.3 },
                390: { slidesPerView: 1.7 },
                420: { slidesPerView: 1.8 },
                470: { slidesPerView: 1.9 },
                500: { slidesPerView: 2.1 },
                550: { slidesPerView: 2.3 },
                600: { slidesPerView: 2.4 },
                700: { slidesPerView: 2.5 },
                750: { slidesPerView: 2.6 },
              }}
            >
              {physicalCards.map((item) => (
                <SwiperSlide
                  key={item.id}
                  className={`w-[200px] px-4 h-[300px] flex flex-col items-center justify-center bg-white rounded-2xl shadow-xl border ${
                    selectedPhysicalCardID === item.id
                      ? "border-2 border-[#AA00FF66] bg-gradient-to-b from-[#F7EEFF] to-white"
                      : "border-2 border-[#F7EEFF]"
                  }`}
                  onClick={() => {
                    setSelectedPhysicalCardID(item.id);
                    localStorage.setItem(
                      "setSelectedPhysicalCardID",
                      item.id.toString()
                    );
                  }}
                >
                  <img
                    src={item.banner}
                    alt={item.name}
                    className={`w-[190px] h-[190px] transition-all `}
                  />
                  <h4 className="text-base text-[#2D0A48] font-semibold mt-2">
                    {item.name}
                  </h4>
                  <button
                    onClick={() => setIsPhysicalCardOpen(true)}
                    className="w-full py-1 px-4 text-[#2D0A48] rounded-full text-sm font-medium border-2 border-[#A780C3] bg-[#FCF7FF] flex items-center justify-center gap-2 mt-4"
                  >
                    <Eye color="#76558F" /> دیدن
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}

      {/* =============================== */}
      <div className="relative my-8 w-full">
        <div className="h-[2px] bg-[#e5e5e5] w-full"></div>
        <div className="absolute -top-4 right-8 bg-white px-2 font-vazirmatn font-bold text-[16px] text-[#2d004d]">
          آدرس و موقعیت مکانی
        </div>
      </div>
      {/* =============================== */}

      <div className="relative mb-6 w-full px-4">
        <div
          onClick={() => setIsProvinceSelected(true)}
          className="w-full flex items-center justify-start bg-white text-sm rounded-full h-12 border-2 border-[#999999] px-4"
        >
          {selectedProvince}
        </div>
        {selectedProvince !== "استان" && (
          <div className="absolute -top-3 right-8 bg-white px-2 font-vazirmatn font-semibold text-sm text-[#2d004d]">
            استان
          </div>
        )}
        {isProvinceSelected && (
          <div className="w-full absolute top-12 px-4 right-0 left-0 z-[1000]">
            {/* =========================== */}
            <div className="w-full flex flex-col py-4 bg-white border-2 border-[#F7EEFF] shadow-lg rounded-2xl h-[200px] overflow-y-scroll">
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

              {filteredProvinces.map((prov, index) => (
                <div
                  onClick={() => {
                    setSelectedProvince(prov.label);
                    setIsProvinceSelected(false);
                  }}
                  key={index}
                  className=" w-full text-[#2D0A48] py-1.5 border-b-2 border-gray-300 hover:bg-[#F7EEFF] px-4"
                >
                  {prov.label}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* =============================== */}
      {/* =============================== */}

      <div className="relative mb-6 w-full px-4">
        <div
          onClick={() => setIsCitySelected(true)}
          className="w-full flex items-center justify-start bg-white text-sm rounded-full h-12 border-2 border-[#999999] px-4"
        >
          {selectedCity}
        </div>
        {selectedCity !== "شهر" && (
          <div className="absolute -top-3 right-8 bg-white px-2 font-vazirmatn font-semibold text-sm text-[#2d004d]">
            شهر
          </div>
        )}
        {isCitySelected && (
          <div className="w-full absolute top-12 px-4 right-0 left-0 z-[1000]">
            {/* =========================== */}
            <div className="w-full flex flex-col py-4 bg-white border-2 border-[#F7EEFF] shadow-lg rounded-2xl h-[200px] overflow-y-scroll">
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
                  onClick={handleVoiceSearchCity}
                />
                <input
                  type="text"
                  placeholder="جستجو"
                  className="w-full bg-[#7878801F] py-2 rounded-full px-10 outline-none"
                  value={searchTermCity}
                  onChange={(e) => setSearchTermCity(e.target.value)}
                />
              </div>

              {filteredCities.map((city, index) => (
                <div
                  onClick={() => {
                    setSelectedCity(city.label);
                    setIsCitySelected(false);
                  }}
                  key={index}
                  className=" w-full text-[#2D0A48] py-1.5 border-b-2 border-gray-300 hover:bg-[#F7EEFF] px-4"
                >
                  {city.label}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* =============================== */}
      {/* map============ */}

      <div className="px-4">
       
        <LocationPicker
          province={selectedProvince}
          setProvince={setSelectedProvince}
          city={selectedCity}
          setCity={setSelectedCity}
        />
      </div>

      {/* =============================== */}

      <div className="relative my-8 w-full px-4">
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          maxLength={200}
          className="w-full bg-white text-sm rounded-xl min-h-[100px] border-2 border-[#999999] px-4 py-2"
          placeholder="آدرس *"
        />
        {address !== "" && (
          <div className="absolute -top-3 right-4 bg-white px-2 font-vazirmatn font-semibold text-sm text-[#2d004d]">
            آدرس *
          </div>
        )}
        <div className="text-xs text-gray-500 mt-1 text-left">
          {address.length}/200
        </div>
      </div>
      {/* =============================== */}

      <div className="relative mb-7 w-full">
        <div className="h-[2px] bg-[#e5e5e5] w-full"></div>
        <div className="absolute -top-4 right-8 bg-white px-2 font-vazirmatn font-bold text-[16px] text-[#2d004d]">
          شبکه های اجتماعی
        </div>
      </div>
      {/* =============================== */}
      <div className="relative mb-6 w-full px-4">
        <input
          value={telegram}
          onChange={(e) => setTelegram(e.target.value)}
          type="text"
          className="w-full bg-white text-sm rounded-full h-12 border-2 border-[#999999] px-4"
          placeholder="شناسه تلگرام"
        />
        {telegram !== "" && (
          <div className="absolute -top-3 right-8 bg-white px-2 font-vazirmatn font-semibold text-sm text-[#2d004d]">
            شناسه تلگرام
          </div>
        )}
      </div>

      {/* =============================== */}
      <div className="relative mb-6 w-full px-4">
        <input
          value={instagram}
          onChange={(e) => setInstagram(e.target.value)}
          type="text"
          className="w-full bg-white text-sm rounded-full h-12 border-2 border-[#999999] px-4"
          placeholder="شناسه اینستاگرام"
        />
        {instagram !== "" && (
          <div className="absolute -top-3 right-8 bg-white px-2 font-vazirmatn font-semibold text-sm text-[#2d004d]">
            شناسه اینستاگرام
          </div>
        )}
      </div>

      {/* =============================== */}
      <div className="relative mb-6 w-full px-4">
        <input
          value={whatsUp}
          onChange={(e) => setWhatsUp(e.target.value)}
          type="text"
          className="w-full bg-white text-sm rounded-full h-12 border-2 border-[#999999] px-4"
          placeholder="شماره واتس‌اپ"
        />
        {whatsUp !== "" && (
          <div className="absolute -top-3 right-8 bg-white px-2 font-vazirmatn font-semibold text-sm text-[#2d004d]">
            شماره واتس‌اپ
          </div>
        )}
      </div>
      {/* =============================== */}
      <div className="w-full flex items-center justify-center gap-4 px-4">
        <button
          onClick={() => navigate("/visit-card")}
          className="w-1/3 py-3 bg-white border-2 border-[#C73A3A] text-lg text-[#C73A3A] rounded-full font-semibold"
        >
          انصراف
        </button>
        <button
          onClick={onNext}
          className={`w-2/3 py-3 text-white flex gap-2 items-center justify-center text-lg rounded-full font-semibold bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white"
                   `}
        >
          بعدی <MoveLeft className={` text-white `} />
        </button>
      </div>
      {/* =============================== */}

      {isPhysicalCardOpen && (
        <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
          <div className="relative bg-white w-[95%] max-w-lg max-h-[750px] rounded-2xl p-4 overflow-y-scroll">
            <div
              onClick={() => setIsPhysicalCardOpen(false)}
              className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
            >
              X
            </div>
            <p className="text-center text-[#AA00FF] text-lg font-semibold">
              جزییات کارت ویزیت فیزیکی
            </p>

            {(() => {
              const selectedCard = physicalCards.find(
                (card) => card.id === selectedPhysicalCardID
              );
              if (!selectedCard) return null;
              return (
                <div>
                  <div className="w-full flex flex-col items-center justify-center gap-4 mt-4">
                    <img
                      src={selectedCard.banner}
                      alt={selectedCard.name}
                      className="w-[200px] h-[270px] object-contain rounded-xl"
                    />

                    <h3 className="text-[#2D0A48] font-semibold text-lg">
                      {selectedCard.name}
                    </h3>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default Information;
