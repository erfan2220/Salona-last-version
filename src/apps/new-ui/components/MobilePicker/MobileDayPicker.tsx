import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import Picker from "./+components/index";

function renderOptions(options: string[]) {
  return options.map((option) => (
    <Picker.Item key={option} value={option}>
      {({ selected }) => (
        <div
          className={`text-3xl ${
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

const MobileDayPicker = ({ value, onChange }: Props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [pickerValue, setPickerValue] = useState({
    days: value?.replace(" روز", "") || "7",
  });

  const onSubmit = () => {
    onChange(`${pickerValue.days}`);
    setModalOpen(false);
  };

  useEffect(() => {
    if (modalOpen && value) {
      setPickerValue({
        days: value.replace(" روز", ""),
      });
    }
  }, [modalOpen]);

  // تولید اعداد از 1 تا 365
  const dayOptions = Array.from({ length: 365 }, (_, i) =>
    (i + 1).toString()
  );

  return (
    <>
      <div
        onClick={() => setModalOpen(true)}
        className={`h-20 w-20 shadow-md rounded-xl border-2 flex flex-col items-center justify-center cursor-pointer ${
          value
            ? "border-[#AA00FF66] text-[#AA00FF]"
            : "border-[#F7EEFF] text-[#2D0A48]"
        }`}
      >
        {value ? (
          <>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs mt-1">روز انتخابی</p>
          </>
        ) : (
          <>
            <p className="text-3xl font-bold text-[#AA00FF]">+</p>
            <p className="text-xs text-center font-bold mt-1">دلخواه</p>
          </>
        )}
      </div>

      {/* modal DayPicker */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        className="p-6 rounded-lg w-full max-w-sm"
      >
        <div className="flex flex-col items-center w-full">
          {/* ====selected days on top ==== */}
          <div className="mb-6 text-center">
            <p className="text-2xl font-bold">{pickerValue.days} روز</p>
            <p className="text-sm text-gray-500 mt-1">تعداد روزهای انتخابی</p>
          </div>

          {/* =====day picker part===== */}
          <div className="flex items-center justify-center w-full">
            <div className="flex justify-center items-center">
              <div className="flex-1 flex justify-center">
                <Picker
                  dir="rtl"
                  className="px-4"
                  value={pickerValue}
                  onChange={setPickerValue}
                  wheelMode="natural"
                >
                  <Picker.Column name="days">
                    {renderOptions(dayOptions)}
                  </Picker.Column>
                </Picker>
              </div>
            </div>
          </div>

          {/* ====ok and cancel button ==== */}
          <div className="w-full flex items-center justify-center gap-4 pt-8 mt-4">
            <Button
              variant="outline"
              className="px-8 py-3 text-lg"
              onClick={() => setModalOpen(false)}
            >
              لغو
            </Button>
            <Button
              className="px-10 py-3 text-lg bg-[#AA00FF]"
              onClick={onSubmit}
            >
              تأیید
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default MobileDayPicker;