import { useState } from "react";
import banner from "../../assets/pics/salon.png";
import banner2 from "../../assets/pics/salon2.png";
import { MapPin, CalendarDays, Bookmark, X } from "lucide-react";

// تعریف نوع برای سرویس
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

const DiscountEvent = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [savedItems, setSavedItems] = useState<number[]>([]);

  const handleOpenModal = (service: Service) => {
    setSelectedService(service);
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setSelectedService(null);
  };

  const toggleSave = (serviceId: number) => {
    if (savedItems.includes(serviceId)) {
      setSavedItems(savedItems.filter((id) => id !== serviceId));
    } else {
      setSavedItems([...savedItems, serviceId]);
    }
  };

  const isServiceSaved = (serviceId: number) => savedItems.includes(serviceId);

  return (
    <div className="mx-auto w-full max-w-3xl mt-12">
      {services.map((service) => (
        <div
          onClick={() => handleOpenModal(service)}
          key={service.id}
          className="relative rounded-3xl border-[#F7EEFF] border-2 mb-8 cursor-pointer transition-transform hover:scale-[1.02]"
        >
          <div className="w-full h-[260px]">
            <img
              src={service.banner}
              alt="salon"
              className="h-full object-cover w-full rounded-3xl"
            />
          </div>

          <div
            onClick={(e) => {
              e.stopPropagation();
              toggleSave(service.id);
            }}
            className="absolute right-2 top-2 p-2 rounded-full cursor-pointer"
            style={{
              backgroundColor: isServiceSaved(service.id)
                ? "#AA00FF"
                : "#AA00FF66",
            }}
          >
            <Bookmark
              fill={isServiceSaved(service.id) ? "white" : "transparent"}
              color="white"
              size={20}
            />
          </div>

          <div className="flex items-center justify-between gap-4 p-4">
            <p className="text-base text-[#2D0A48] font-semibold">
              {service.title}
            </p>
            {service.discount !== "" && (
              <div className="flex flex-col text-[#AA00FF] text-xl font-bold">
                <p>{service.discount} %</p>
                <p className="text-base">تخفیف</p>
              </div>
            )}
          </div>

          <div className="flex items-start justify-between px-4 pb-4">
            <div>
              <span className="flex gap-2 items-center mb-2 text-[#2D0A48] text-sm font-medium">
                <CalendarDays color="#76558F" size={18} /> تا {service.date}
              </span>
              <span className="flex gap-2 items-center text-[#2D0A48] text-sm font-medium">
                <MapPin color="#76558F" size={18} /> {service.location}
              </span>
            </div>

            {service.mainCost === "رایگان" ? (
              <p className="text-[#067A57] font-medium text-sm">رایگان</p>
            ) : (
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-[#067A57] font-bold text-sm">
                    {service.costWithDiscount}
                  </p>
                  <p className="text-[#067A57] font-medium text-sm">تومان</p>
                </div>
                <p className="text-[#999999] text-sm line-through font-medium">
                  {service.mainCost}
                </p>
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Modal */}
      {isOpen && selectedService && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50"
          onClick={handleCloseModal}
        >
          <div
            className="relative bg-white rounded-3xl border-2 border-[#F7EEFF] max-w-2xl w-full max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute left-4 top-4 z-10 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
            >
              <X size={24} color="#2D0A48" />
            </button>

            {/* Content Section - Scrollable */}
            <div className="flex-1 overflow-y-auto">
              <div className="w-full h-64 rounded-t-3xl">
                <img
                  src={selectedService.banner}
                  alt="salon"
                  className="h-full object-cover w-full rounded-t-3xl"
                />
              </div>

              <div
                onClick={() => toggleSave(selectedService.id)}
                className="absolute right-2 top-2 p-2 rounded-full cursor-pointer"
                style={{
                  backgroundColor: isServiceSaved(selectedService.id)
                    ? "#AA00FF"
                    : "#AA00FF66",
                }}
              >
                <Bookmark
                  fill={
                    isServiceSaved(selectedService.id) ? "white" : "transparent"
                  }
                  color="white"
                  size={20}
                />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <p className="text-lg text-[#2D0A48] font-semibold">
                    {selectedService.title}
                  </p>
                  {selectedService.discount !== "" && (
                    <div className="flex flex-col text-[#AA00FF] text-xl font-bold">
                      <p>{selectedService.discount} %</p>
                      <p className="text-base">تخفیف</p>
                    </div>
                  )}
                </div>

                {selectedService.description && (
                  <div className="mb-4">
                    <p className="text-[#2D0A48] text-sm leading-6">
                      {selectedService.description}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Fixed Bottom Section */}
            <div className="sticky bottom-0 bg-white shadow-[0_-5px_5px_#00000014] p-6 rounded-b-3xl">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <span className="flex gap-2 items-center mb-2 text-[#2D0A48] text-sm font-medium">
                    <CalendarDays color="#76558F" size={18} /> تا{" "}
                    {selectedService.date}
                  </span>
                  <span className="flex gap-2 items-center text-[#2D0A48] text-sm font-medium">
                    <MapPin color="#76558F" size={18} />{" "}
                    {selectedService.location}
                  </span>
                </div>

                {selectedService.mainCost === "رایگان" ? (
                  <p className="text-[#067A57] font-medium text-lg">رایگان</p>
                ) : (
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end">
                      <p className="text-[#067A57] font-bold text-lg">
                        {selectedService.costWithDiscount}
                      </p>
                      <p className="text-[#067A57] font-medium text-sm">
                        تومان
                      </p>
                    </div>
                    <p className="text-[#999999] text-sm line-through font-medium">
                      {selectedService.mainCost}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-center gap-4 w-full">
                <button
                  onClick={handleCloseModal}
                  className="w-full bg-white border-[#A780C3] border-2 text-[#A780C3] py-3 rounded-full font-semibold hover:bg-[#F7EEFF] transition-colors"
                >
                  بستن
                </button>
                <button className="w-full bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white py-3 rounded-full font-semibold hover:from-[#9900DD] hover:to-[#D49AFF] transition-colors">
                  پرداخت
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiscountEvent;