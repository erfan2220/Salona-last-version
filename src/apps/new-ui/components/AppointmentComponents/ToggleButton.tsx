import React from "react";

interface ToggleButtonType {
  booleanState: boolean;
  onclick: () => void;
  label?: string;
}

const ToggleButton: React.FC<ToggleButtonType> = ({
  booleanState,
  onclick,
  label,
}) => {
  return (
    <div className="flex gap-3 items-center ">
      <button
        className={`relative w-16 h-[28px] rounded-full transition-all duration-300 hover:cursor-pointer ${
          booleanState ? "bg-[#AA00FF]" : "bg-[#78787833]"
        }`}
        onClick={onclick}
      >
        <div
          className={`z-10 absolute w-10 h-[24px] bg-white rounded-full top-0.5 transition-all duration-700 ${
            booleanState ? "right-0.5" : "left-0.5"
          }`}
        ></div>
      </button>

      <p className="text-[#2D0A48] text-base mt-0.5">{label}</p>
    </div>
  );
};

export default ToggleButton;
