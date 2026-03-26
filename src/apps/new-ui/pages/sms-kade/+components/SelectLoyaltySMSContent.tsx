import { useState } from "react";
import { LoyaltySMSTextContent } from "./MockData";
import tick from "../../../assets/appointment/tick.svg";
import emptyTick from "../../../assets/appointment/emptyTick.svg";

interface Props {
  onClick: () => void;
}

const SelectLoyaltySMSContent: React.FC<Props> = ({ onClick }) => {
  const [selectedSMS, setSelectedSMS] = useState<number | null>(null);
  const [counterSMS, setCounterSMS] = useState(0);
  const [selectedTextSMS, setSelectedTextSMS] = useState(
    localStorage.getItem("selectedLoyaltyTextSMS") || ""
  );
  const [selectedThankSMS, setSelectedThankSMS] = useState(
    localStorage.getItem("selectedLoyaltyThankSMS") || ""
  );
  const [selectedNumberSMS, setSelectedNumberSMS] = useState(
    localStorage.getItem("selectedLoyaltyNumberSMS") || ""
  );

  const [selectedNameSMS, setSelectedNameSMS] = useState(
    localStorage.getItem("selectedLoyaltyNameSMS") || ""
  );

  const handleSelectSMS = () => {
    localStorage.setItem("selectedLoyaltyTextSMS", selectedTextSMS.toString());
    localStorage.setItem("selectedLoyaltyThankSMS", selectedThankSMS.toString());
    localStorage.setItem("selectedLoyaltyNumberSMS", selectedNumberSMS.toString());
    localStorage.setItem("selectedLoyaltyNameSMS", selectedNameSMS.toString());
    localStorage.setItem("counterLoyaltySMS", counterSMS.toString());
    onClick();
  };

  return (
    <div className="relative mt-4 flex flex-col items-center justify-center pb-16">
      <div className=" w-full max-w-[480px] fixed top-[17px] bg-white py-6 text-center rounded-2xl">
        <div
          onClick={onClick}
          className="absolute z-20 cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2"
        >
          X
        </div>
        <p className="text-base text-[#76558F]">انتخاب محتوای پیام</p>
      </div>

      <div className="w-full max-w-[480px] h-12 bg-gradient-to-b from-white to-white/20 fixed top-[80px]" />
      {/* ============================================== */}
      <div className="mt-16">
        {LoyaltySMSTextContent.map((sms) => (
          <div
            key={sms.id}
            className={`w-full text-sm text-[#000000E5] font-semibold border-2 border-[#0000001A] bg-white shadow-md p-4 rounded-2xl mb-4 ${
              selectedSMS === sms.id ? "border-[#AA00FF]" : ""
            }`}
            onClick={() => {
              setSelectedSMS(sms.id);
              setSelectedTextSMS(sms.text);
              setSelectedThankSMS(sms.thank);
              setSelectedNameSMS(sms.name);
              setSelectedNumberSMS(sms.phoneNumber);
              setCounterSMS(sms.smsCounter);
            }}
          >
            <p>{sms.sayHello}</p>
            <p>{sms.text}</p>
            <p>{sms.thank}</p>
            <p>{sms.name}</p>
            <p>{sms.phoneNumber}</p>

            <div className="flex items-center gap-5 mt-5">
              {selectedSMS === sms.id ? (
                <img src={tick} alt="tick" />
              ) : (
                <img src={emptyTick} alt="emptyTick" />
              )}

              <div className="flex gap-1">
                <p>در این الگو</p>
                <p className="text-[#AA00FF]">{sms.smsCounter}</p>
                <p>پیامک کسر می‌شود</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* ===================================== */}
      <div className="flex gap-4 items-center w-full px-4 fixed mx-auto bottom-10 max-w-[460px]">
        <button
          onClick={onClick}
          className="w-1/3 h-12 mt-4 flex items-center gap-2 justify-center border-2 border-[#A780C3] rounded-full bg-white text-[#A780C3] font-semibold text-center"
        >
          بستن
        </button>

        <button
          onClick={handleSelectSMS}
          className="w-2/3 h-12 mt-4 flex items-center gap-2 justify-center rounded-full bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white font-semibold text-center"
        >
          انتخاب پیامک
        </button>
      </div>
    </div>
  );
};

export default SelectLoyaltySMSContent;
