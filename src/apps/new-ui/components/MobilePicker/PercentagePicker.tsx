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
          {option}%
        </div>
      )}
    </Picker.Item>
  ));
}

interface Props {
  value?: string ;
  onChange: (newValue: string) => void;
}

const MobilePercentagePicker = ({ value, onChange }: Props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [pickerValue, setPickerValue] = useState({
    percentage: value?.replace("%", "") || "10",
  });

  const onSubmit = () => {
    onChange(`${pickerValue.percentage}`);
    setModalOpen(false);
  };

  useEffect(() => {
    if (modalOpen && value) {
      setPickerValue({
        percentage: value.replace("%", ""),
      });
    }
  }, [modalOpen]);

  // تولید اعداد از 1 تا 100
  const percentageOptions = Array.from({ length: 100 }, (_, i) =>
    (i + 1).toString().padStart(2, "0")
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
            <p className="text-sm mt-2">درصد انتخابی</p>
          </>
        ) : (
          <>
            <p className="text-3xl font-bold text-[#AA00FF]">+</p>
            <p className="text-base text-center font-bold">دلخواه</p>
          </>
        )}
      </div>

      {/* modal PercentagePicker */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        className="p-6 rounded-lg w-full max-w-sm"
      >
        <div className="flex flex-col items-center w-full">
          {/* ====selected percentage on top ==== */}
          <div className="mb-6 text-center">
            <p className="text-2xl font-bold">{pickerValue.percentage}%</p>
            <p className="text-sm text-gray-500 mt-1">درصد انتخابی</p>
          </div>

          {/* =====percentage picker part===== */}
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
                  <Picker.Column name="percentage">
                    {renderOptions(percentageOptions)}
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

export default MobilePercentagePicker;
