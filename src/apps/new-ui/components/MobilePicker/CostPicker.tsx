import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";

interface Props {
  value?: string | null;
  onChange: (newValue: string) => void;
}

const CostPicker = ({ value, onChange }: Props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const onSubmit = () => {
    if (inputValue && !isNaN(Number(inputValue))) {
      onChange(`${inputValue}`);
      setModalOpen(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // فقط اعداد مجاز هستند
    if (/^\d*$/.test(value)) {
      setInputValue(value);
    }
  };

  useEffect(() => {
    if (modalOpen && value) {
      setInputValue(value);
    }
  }, [modalOpen]);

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
            <p className="text-lg font-bold text-center">{value}</p>
          </>
        ) : (
          <>
            <p className="text-3xl font-bold text-[#AA00FF]">+</p>
            <p className="text-base text-center font-bold">دلخواه</p>
          </>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        className="p-6 rounded-lg w-full max-w-sm"
      >
        <div className="flex flex-col items-center w-full">
          {/* عنوان */}
          <div className="mb-6 text-center">
            <p className="text-2xl font-bold">مقدار تومان</p>
            <p className="text-sm text-gray-500 mt-1">
              مبلغ مورد نظر را وارد کنید
            </p>
          </div>

          {/* اینپوت برای وارد کردن مقدار */}
          <div className="w-full mb-6">
            <div className="relative">
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={inputValue}
                onChange={handleInputChange}
                className="w-full p-4 text-2xl text-center border-2 border-[#AA00FF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#AA00FF]"
                placeholder="0"
                autoFocus
              />
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                تومان
              </span>
            </div>
          </div>

          {/* دکمه‌های تایید و لغو */}
          <div className="w-full flex items-center justify-center gap-4 pt-4">
            <Button
              variant="outline"
              className="px-8 py-3 text-lg flex-1"
              onClick={() => setModalOpen(false)}
            >
              لغو
            </Button>
            <Button
              className="px-10 py-3 text-lg bg-[#AA00FF] flex-1"
              onClick={onSubmit}
              disabled={!inputValue || isNaN(Number(inputValue))}
            >
              تأیید
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default CostPicker;
