import { MinusIcon, PlusIcon } from "lucide-react";
import React from "react";

interface IncreaseDecreaseNumberProps {
  label?: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (newValue: number) => void;
  step?: number;
  className?: string;
}

const IncreaseDecreaseNumber: React.FC<IncreaseDecreaseNumberProps> = ({
  label,
  value,
  min = 0,
  max = 10,
  onChange,
  step = 1,
}) => {
  const handleIncrease = () => {
    const newValue = value + step;
    if (newValue <= max) {
      onChange(newValue);
    }
  };

  const handleDecrease = () => {
    const newValue = value - step;
    if (newValue >= min) {
      onChange(newValue);
    }
  };

  const isDecreaseDisabled = value <= min;
  const isIncreaseDisabled = value >= max;

  return (
    <div className='border-[#0000001A] border-2 shadow-md rounded-2xl my-8 p-4 pb-6'>
      {label ? (
        <label className="block mb-4 whitespace-nowrap text-[#000000E5] text-base font-semibold">
          {label}
        </label>
      ) : (
        <></>
      )}
      <div className="flex items-center justify-center w-full gap-4">
        <button
          className="h-12 w-12 bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] flex justify-center items-center rounded-full"
          onClick={handleIncrease}
          disabled={isIncreaseDisabled}
        >
          <PlusIcon color="white" />
        </button>

        <div className="flex-1 h-12 flex items-center justify-center bg-white border-2 border-[#999999] text-[#2D0A48] rounded-full">
          {value}
        </div>

        <button
          className="h-12 w-12 bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] flex justify-center items-center rounded-full"
          onClick={handleDecrease}
          disabled={isDecreaseDisabled}
        >
          <MinusIcon color="white" />
        </button>
      </div>
    </div>
  );
};

export default IncreaseDecreaseNumber;
