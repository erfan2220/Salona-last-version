import { useEffect, useState } from "react";
import CustomerCardSMS from "./CustomerCardSMS";
import ServicesQuickAppointment from "@/apps/new-ui/components/AppointmentComponents/ServicesQuickAppointment";
import AddCustomer from "@/apps/new-ui/components/AppointmentComponents/AddCustomer";
import arrowWhiteIcon from "../../../assets/smsKade/ArrowWhite.svg";
import arrowGrayIcon from "../../../assets/smsKade/ArrowGray.svg";
import { useNavigate } from "react-router-dom";
import ToggleButtonCost from "./ToggleButtonCost";
import MobilePercentagePicker from "@/apps/new-ui/components/MobilePicker/PercentagePicker";
import CostPicker from "@/apps/new-ui/components/MobilePicker/CostPicker";
import MobileDayPicker from "@/apps/new-ui/components/MobilePicker/MobileDayPicker";

const DiscountValue = [
  {
    id: 1,
    valueToman: "20",
  },
  {
    id: 2,
    valueToman: "50",
  },
  {
    id: 3,
    valueToman: "100",
  },
];

const DiscountPercent = [
  {
    id: 1,
    valuePercent: "10",
  },
  {
    id: 2,
    valuePercent: "20",
  },
  {
    id: 3,
    valuePercent: "30",
  },
];

const DiscountDays = [
  {
    id: 1,
    valueDays: "10",
  },
  {
    id: 2,
    valueDays: "20",
  },
  {
    id: 3,
    valueDays: "30",
  },
];

const DiscountPart = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isToman, setIsToman] = useState(false);
  const [selectedPercentage, setSelectedPercentage] = useState<string>("");
  const [selectedDays, setSelectedDays] = useState<string>("");
  const [selectedCost, setSelectedCost] = useState<string>("");
  const [selectedDayId, setSelectedDayId] = useState<number | null>(null);
  const [selectedPercentId, setSelectedPercentId] = useState<number | null>(
    null
  );
  const [selectedCostId, setSelectedCostId] = useState<number | null>(null);

  const handleCostChange = (newValue: string) => {
    setSelectedCost(newValue);
    setSelectedCostId(null); // Reset selected ID when using picker
  };

  const handlePercentageChange = (newValue: string) => {
    setSelectedPercentage(newValue);
    setSelectedPercentId(null); // Reset selected ID when using picker
    console.log("درصد انتخاب شده:", newValue);
  };

  const handleDaysChange = (newValue: string) => {
    setSelectedDays(newValue);
    setSelectedDayId(null); // Reset selected ID when using picker
  };

  const handleSelectCost = (id: number, value: string) => {
    setSelectedCost(value);
    setSelectedCostId(id);
  };

  const handleSelectPercentage = (id: number, value: string) => {
    setSelectedPercentage(value);
    setSelectedPercentId(id);
  };

  const handleSelectDay = (id: number, value: string) => {
    setSelectedDays(value);
    setSelectedDayId(id);
  };

  useEffect(() => {
    localStorage.setItem("selectedDiscountCost", selectedCost.toString());
    localStorage.setItem(
      "selectedDiscountPercentage",
      selectedPercentage.toString()
    );
    localStorage.setItem("selectedDiscountDay", selectedDays.toString());
  }, [selectedCost, selectedPercentage, selectedDays]);

  const btnTrigger = (selectedCost || selectedPercentage) && selectedDays;

  const navigate = useNavigate();

  return (
    <div>
      {/* <div className="bg-white py-12 font-medium text-[20px] leading-[24px] mt-1 text-[#AA00FF] max-w-2xl flex items-center justify-center text-center fixed -top-2 w-full z-10 h-28">
        <p>اس ام اس کده</p>
      </div> */}
      <div>
        <div className="px-4 py-5">
          {/* =====discount value======= */}
          <div className="relative border-y-2 border-[#0000001A]">
            <span className="absolute right-3 top-0 transform -translate-y-1/2 bg-white px-2 text-sm font-semibold text-[#2D0A48]">
              مقدار تخفیف
            </span>
            <div className="absolute left-3 top-0 transform -translate-y-1/2 bg-white px-2">
              <ToggleButtonCost
                booleanState={isToman}
                onclick={() => setIsToman(!isToman)}
              />
            </div>
            {/* ============toman============== */}

            {isToman ? (
              <div className="w-full pt-4 my-4 flex flex-wrap items-center justify-start gap-2">
                <CostPicker value={selectedCost} onChange={handleCostChange} />

                {DiscountValue.map((valueToman) => (
                  <div
                    onClick={() =>
                      handleSelectCost(valueToman.id, valueToman.valueToman)
                    }
                    key={valueToman.id}
                    className={`w-20 flex-col rounded-xl h-20 border-2 flex items-center justify-center text-lg font-semibold
                      ${
                        selectedCostId === valueToman.id
                          ? "border-[#AA00FF66] bg-gradient-to-b from-[#F7EEFF] to-white text-[#AA00FF]"
                          : "border-[#F7EEFF] text-[#2D0A48]"
                      }
                    `}
                  >
                    <p>{valueToman.valueToman}</p>
                    <p>تومان</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full pt-4 my-4 flex flex-wrap items-center justify-start gap-2">
                <MobilePercentagePicker
                  value={selectedPercentage}
                  onChange={handlePercentageChange}
                />

                {DiscountPercent.map((valuePercent) => (
                  <div
                    onClick={() =>
                      handleSelectPercentage(
                        valuePercent.id,
                        valuePercent.valuePercent
                      )
                    }
                    key={valuePercent.id}
                    className={`w-20 flex-col rounded-xl h-20 border-2 flex items-center justify-center text-lg font-semibold
                      ${
                        selectedPercentId === valuePercent.id
                          ? "border-[#AA00FF66] bg-gradient-to-b from-[#F7EEFF] to-white text-[#AA00FF]"
                          : "border-[#F7EEFF] text-[#2D0A48]"
                      }
                    `}
                  >
                    <p>{valuePercent.valuePercent}</p>
                    <p>درصد</p>
                  </div>
                ))}
              </div>
            )}

            {/* ===============percent================== */}
          </div>
          {/* =====discount day======= */}
          <div className="relative border-y-2 border-[#0000001A] mt-10">
            <span className="absolute right-3 top-0 transform -translate-y-1/2 bg-white px-2 text-sm font-semibold text-[#2D0A48]">
              تعداد روزهای تخفیف
            </span>
            <div className="w-full my-4 flex flex-wrap items-center justify-start gap-2">
              <MobileDayPicker
                value={selectedDays}
                onChange={handleDaysChange}
              />

              {DiscountDays.map((day) => (
                <div
                  onClick={() => handleSelectDay(day.id, day.valueDays)}
                  key={day.id}
                  className={`w-20 flex-col rounded-xl h-20 border-2 flex items-center justify-center text-lg font-semibold
                    ${
                      selectedDayId === day.id
                        ? "border-[#AA00FF66] bg-gradient-to-b from-[#F7EEFF] to-white text-[#AA00FF]"
                        : "border-[#F7EEFF] text-[#2D0A48]"
                    }
                  `}
                >
                  <p>{day.valueDays}</p>
                  <p>روز</p>
                </div>
              ))}
            </div>
          </div>

          {/* =====services ======= */}
          <div className="relative border-y-2 border-[#0000001A] mt-10">
            <span className="absolute right-3 top-0 transform -translate-y-1/2 bg-white px-2 text-sm font-semibold text-[#2D0A48]">
              خدمات مورد تخفیف
            </span>
            <div className=" my-4">
              <ServicesQuickAppointment />
            </div>
          </div>

          {/* =====select customer ======= */}
          <div className="relative border-y-2 border-[#0000001A] mt-10">
            <span className="absolute right-3 top-0 transform -translate-y-1/2 bg-white px-2 text-sm font-semibold text-[#2D0A48]">
              انتخاب مشتریان
            </span>

            <span
              onClick={() => setIsOpen(true)}
              className="absolute flex gap-2 items-center px-3 border-2 border-[#AA00FF] rounded-full left-4 top-0 transform -translate-y-1/2 bg-white py-1 text-sm font-semibold text-[#2D0A48]"
            >
              <p className="text-[#AA00FF] text-2xl">+</p>
              <p className="text-[#000000E5]">افزودن مشتری</p>
            </span>

            <div className="py-4 my-4">
              <CustomerCardSMS />
            </div>
          </div>
        </div>
        {/* =======buttons========= */}
        <div className="w-full flex gap-4 items-center fixed bottom-10 mx-auto max-w-2xl px-4 z-30 ">
          <button
            onClick={() => navigate("/explore")}
            className="border-2 border-[#C73A3A] bg-white text-[#C73A3A] text-lg h-14 rounded-full w-full"
          >
            انصراف
          </button>
          <button
            disabled={!btnTrigger}
            className={`flex items-center justify-center gap-2 text-lg h-14 rounded-full w-full ${
              btnTrigger
                ? "text-white bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF]"
                : "text-[#999999] bg-white border-2 border-[#999999]"
            }`}
          >
            <p>ارسال پیامک</p>
            {btnTrigger ? (
              <img src={arrowWhiteIcon} alt="arrow icon" />
            ) : (
              <img src={arrowGrayIcon} alt="arrow icon" />
            )}
          </button>
        </div>

        {/* ============== */}

        {isOpen && (
          <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
            <div className="relative bg-white w-[95%] max-w-lg max-h-[600px] rounded-2xl p-4 overflow-y-scroll">
              <div
                onClick={() => setIsOpen(false)}
                className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
              >
                X
              </div>
              <AddCustomer onclick={() => setIsOpen(false)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscountPart;
