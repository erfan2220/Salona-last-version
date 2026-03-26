import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import Picker from "./+components/index";
import calenderIcon from "../../assets/appointment/calenderIcon.svg";

function renderOptions(options: string[]) {
  return options.map((option) => (
    <Picker.Item key={option} value={option}>
      {({ selected }) => (
        <div
          className={`text-base ${
            // تغییر سایز فونت به 16px
            selected ? `font-bold text-[#AA00FF]` : "text-neutral-400"
          }`}
        >
          {option}
        </div>
      )}
    </Picker.Item>
  ));
}

interface Props {
  value?: string | null;
  onChange: (newValue: string) => void;
}

const SimpleDatePicker = ({ value, onChange }: Props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [pickerValue, setPickerValue] = useState({
    year: new Date().getFullYear().toString(),
    month: (new Date().getMonth() + 1).toString().padStart(2, "0"),
    day: new Date().getDate().toString().padStart(2, "0"),
    monthName: "فروردین",
  });

  // ماه‌های شمسی
  const persianMonths = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];

  const onSubmit = () => {
    const monthNumber = (persianMonths.indexOf(pickerValue.monthName) + 1)
      .toString()
      .padStart(2, "0");
    const formattedDate = `${pickerValue.year}-${monthNumber}-${pickerValue.day}`;

    onChange(formattedDate);
    localStorage.setItem("birthDate", formattedDate); // ذخیره در localStorage
    setModalOpen(false);
  };

  useEffect(() => {
    if (modalOpen && value) {
      const [year, month, day] = value.split("-");
      const monthIndex = parseInt(month) - 1;
      setPickerValue({
        year,
        month,
        day,
        monthName: persianMonths[monthIndex >= 0 ? monthIndex : 0],
      });
    }
  }, [modalOpen]);

  // تولید روزهای ماه
  const getDaysInMonth = () => {
    const days = [];
    const daysCount = 31;
    for (let i = 1; i <= daysCount; i++) {
      days.push(i.toString().padStart(2, "0"));
    }
    return days;
  };

  // تولید سال‌ها از 1320 تا سال جاری شمسی
  const getYears = () => {
    const years = [];
    const currentYear = 1404;
    const startYear = 1320;

    for (let i = currentYear; i >= startYear; i--) {
      years.push(i.toString());
    }
    return years;
  };

  const handleMonthChange = (monthName: string) => {
    const monthIndex = persianMonths.indexOf(monthName);
    setPickerValue((prev) => ({
      ...prev,
      monthName,
      month: (monthIndex + 1).toString().padStart(2, "0"),
    }));
  };

  return (
    <div className="relative">
      {/* Input Field ساده */}

      {value && (
        <>
          <p className="absolute bg-white text-sm px-2 -top-3 right-4 text-[#2D0A48]">
            تاریخ تولد
          </p>
        </>
      )}

      <input
        type="text"
        value={value || ""}
        readOnly
        onClick={() => setModalOpen(true)}
        className="border-2 w-full rounded-full border-[#76558F] px-4 py-2 text-sm text-[#2D0A48]"
        placeholder="تاریخ تولد"
      />

      {/* آیکون تقویم */}
      <div
        className="absolute left-3 top-1/2 transform -translate-y-1/2 cursor-pointer border-r-2 border-[#76558F] py-2 pr-3 pl-2"
        onClick={() => setModalOpen(true)}
      >
        <img src={calenderIcon} alt="calendar" className="w-5 h-5" />
      </div>

      {/* Date Picker Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="انتخاب تاریخ تولد"
        className="p-4 rounded-lg w-full max-w-xs" // سایز کوچک‌تر
      >
        <div className="flex flex-col items-center w-full">
          {/* Picker بخش‌های تاریخ */}
          <div className="flex items-center justify-center w-full mb-4">
            <div className="flex justify-center items-center">
              {/* روز */}
              <div className="flex-1">
                <Picker
                  dir="rtl"
                  value={pickerValue}
                  onChange={(newValue) =>
                    setPickerValue((prev) => ({ ...prev, day: newValue.day }))
                  }
                  wheelMode="natural"
                >
                  <Picker.Column name="day">
                    {renderOptions(getDaysInMonth())}
                  </Picker.Column>
                </Picker>
              </div>

              <span className="mx-1 text-base">/</span>

              {/* ماه */}
              <div className="flex-1">
                <Picker
                  dir="rtl"
                  value={{ monthName: pickerValue.monthName }}
                  onChange={(newValue) => handleMonthChange(newValue.monthName)}
                  wheelMode="natural"
                >
                  <Picker.Column name="monthName">
                    {renderOptions(persianMonths)}
                  </Picker.Column>
                </Picker>
              </div>

              <span className="mx-1 text-base">/</span>

              {/* سال */}
              <div className="flex-1">
                <Picker
                  dir="rtl"
                  value={pickerValue}
                  onChange={(newValue) =>
                    setPickerValue((prev) => ({ ...prev, year: newValue.year }))
                  }
                  wheelMode="natural"
                >
                  <Picker.Column name="year">
                    {renderOptions(getYears())}
                  </Picker.Column>
                </Picker>
              </div>
            </div>
          </div>

          {/* دکمه‌های تایید و لغو */}
          <div className="w-full flex justify-center gap-3">
            <Button
              variant="outline"
              className="px-6 py-2 text-sm"
              onClick={() => setModalOpen(false)}
            >
              لغو
            </Button>
            <Button
              className="px-6 py-2 text-sm bg-[#AA00FF]"
              onClick={onSubmit}
            >
              تأیید
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default SimpleDatePicker;
