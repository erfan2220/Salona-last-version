import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import arrowLeft from "../../assets/arrowleft.svg";
import eventIcon from "../../assets/eventIcon.svg";
import banner from "../../assets/pics/salon.png";
import banner2 from "../../assets/pics/salon2.png";
import { MapPin, CalendarDays, Bookmark } from "lucide-react";

interface Service {
  id: number;
  title: string;
  discount: string;
  description: string;
  date: string;
  mainCost: string;
  costWithDiscount: string;
  location: string;
  banner: string;
}

const services: Service[] = [
  {
    id: 1,
    title: "آموزش آرایش صورت (حضوری) + مدرک معتبر بین المللی در پایان دوره",
    discount: "40",
    description:
      "این دوره‌ شامل مباحث تئوری و عملی هستند و به شما این امکان را می‌دهند که مهارت‌های خود را در یک محیط واقعی تقویت کنید. در پایان دوره، معمولاً مدرکی معتبر بین‌المللی به شرکت‌کنندگان اعطا می‌شود که می‌تواند در بازار کار به شما کمک کند.",
    date: " 1 / 06/ 1404",
    mainCost: "120,000,000",
    costWithDiscount: "100,000,000",
    location: "سالن زیبایی مهیا",
    banner: banner,
  },
  {
    id: 2,
    title: "تخفیف خدمات کوتاهی مو",
    discount: "20",
    description: "",
    date: " 1 / 08/ 1404",
    mainCost: "رایگان",
    costWithDiscount: "",
    location: "سالن زیبایی مهیا",
    banner: banner2,
  },
  {
    id: 3,
    title: "آموزش آرایش صورت (آنلاین)",
    discount: "",
    description: "20",
    date: " 1 / 10/ 1404",
    mainCost: "110,000,000",
    costWithDiscount: "100,000,000",
    location: "سالن زیبایی مهیا",
    banner: banner,
  },
];

const Events = () => {
  return (
    <div className="w-full flex flex-col mt-12 items-center justify-center min-h-10">
      <div className="w-full max-w-2xl flex flex-col pr-2">
        {/* ===== */}
        <div className="flex justify-between items-center mb-2 pl-2">
          <div className="w-full flex gap-2 items-center justify-start">
            <img src={eventIcon} alt="giftCard Icon" className="w-7 h-7" />
            <p className="text-[#76558F] text-xl">رویدادها</p>
          </div>

          <Link
            to={"/discount-event"}
            className="w-full flex gap-1 items-center justify-end"
          >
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
            {services.map((service) => (
              <SwiperSlide key={service.id}>
                <div className="relative w-[250px] h-[300px] text-[#000000DE] border-2 border-[#F7EEFF] shadow-lg text-sm  rounded-xl">
                  <img
                    src={service.banner}
                    alt="banner"
                    className="w-[250px] h-[160px] rounded-xl"
                  />
                  <Bookmark
                    color="white"
                    className="absolute top-2 right-2 bg-[#AA00FF66] rounded-full p-1"
                  />
                  <h4 className="pt-4 pb-5 px-4">{service.title}</h4>
                  <div className="w-full flex items-start px-4 justify-between text-xs absolute bottom-5 left-0 right-0">
                    {/* =============== */}
                    <div>
                      <div className="flex items-center gap-1">
                        <CalendarDays color="#76558F" size={18} /> تا{" "}
                        {service.date}
                      </div>
                      <div className="flex items-center mt-2 gap-1">
                        <MapPin color="#76558F" size={18} /> {service.location}
                      </div>
                    </div>
                    {/* ====================== */}
                    <div>
                      {service.costWithDiscount ? (
                        <div>
                          <p className="text-xs text-[#067A57]">
                            <b>{service.costWithDiscount}</b> تومان
                          </p>
                          <p className="text-xs text-[#999999] line-through">
                            {service.mainCost}
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs text-[#067A57]">
                            <b>{service.mainCost}</b>
                          </p>
                        </div>
                      )}
                    </div>
                    {/* ========================== */}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default Events;
