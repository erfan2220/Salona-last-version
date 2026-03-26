import React from "react";

interface ToggleButtonType {
  booleanState: boolean;
  onclick: () => void;
  label1?: string;
  label2?: string;
}

const ToggleButtonCost: React.FC<ToggleButtonType> = ({
  booleanState,
  onclick,
  label1 = "تومان",
  label2 = "درصد",
}) => {
  return (
    <div className="flex gap-3 items-center">
      <button
        className={`relative w-36 h-10 rounded-full transition-all duration-500 hover:cursor-pointer bg-[#AA00FF]`}
        onClick={onclick}
      >
      
        <div
          className={`z-10 absolute w-1/2 h-8 bg-white rounded-full top-1 transition-all duration-500 ${
            booleanState ? "right-1" : "left-1"
          }`}
        ></div>
        
        
        <div className="relative z-20 flex items-center justify-between px-4 h-full">
          <span className={`${booleanState ? "text-[#2D0A48]" : "text-white"}`}>
            {label1}
          </span>
          <span className={`${!booleanState ? "text-[#2D0A48]" : "text-white"}`}>
            {label2}
          </span>
        </div>
      </button>
    </div>
  );
};

export default ToggleButtonCost;