import { useNavigate } from 'react-router-dom';
import whiteArrow from "../../assets/appointment/whiteArrow.svg";
import grayArrow from "../../assets/appointment/grayArrow.svg";

export interface BtnTypeProps {
  onclick: () => void;
  disable: boolean;
  completed: boolean;
}

const Buttons = ({ onclick, disable, completed }: BtnTypeProps) => {
  const navigate = useNavigate();

  return (
    <div className="fixed z-30 max-w-2xl right-0 left-0 bottom-28 px-4 items-center justify-center mx-auto w-full flex gap-4">
      <button
        onClick={() => navigate("/explore")}
        className="text-[#C73A3A] bg-white text-xl font-semibold border-2 border-[#C73A3A] w-1/3 py-2 rounded-full"
      >
        انصراف
      </button>

      <button
        onClick={onclick}
        disabled={disable}
        className={`w-2/3 py-2 border-2 rounded-full text-lg font-semibold ${
          disable
            ? 'border-[#999999] text-[#999999] bg-white'
            : 'border-[#AA00FF] bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white'
        }`}
      >
        <div className="flex gap-1 items-center justify-center">
          {completed ? "بعدی" : "ارسال"}
          {disable?(
            <img src={grayArrow} alt="arrow" className="w-5 h-5" />
          ):(
            <img src={whiteArrow} alt="arrow" className="w-5 h-5" />
          )}
        </div>
      </button>
    </div>
  );
};

export default Buttons;