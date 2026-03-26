import { useEffect, useState } from "react";
import textContent from "../../../assets/smsKade/text.svg";
import CustomerCardSMS from "./CustomerCardSMS";
import tick from "../../../assets/appointment/tick.svg";
import emptyTick from "../../../assets/appointment/emptyTick.svg";
import arrowWhiteIcon from "../../../assets/smsKade/ArrowWhite.svg";
import arrowGrayIcon from "../../../assets/smsKade/ArrowGray.svg";
import { useNavigate } from "react-router-dom";
import SelectLoyaltySMSContent from "./SelectLoyaltySMSContent";
import SubmitLoyaltySMSContext from "./SubmitLoyaltySMSContext";

const LoyaltySMS = () => {
  const [isSMSTypeOpen, setIsSMSTypeOpen] = useState(false);
  const [isNumber, setIsNumber] = useState(false);
  const [isBusinessCard, setIsBusinessCard] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  const navigate = useNavigate();

  // تابع برای خواندن مقدار از localStorage
  const getSelectedCustomersCount = () => {
    const saved = localStorage.getItem("selectedCustomersCount");
    return saved ? Number(saved) : 0;
  };

  const [selectedCustomersCount, setSelectedCustomersCount] = useState(
    getSelectedCustomersCount()
  );

  // شرط فعال شدن دکمه: اگر تعداد مشتریان انتخاب شده بیشتر از صفر باشد
  const btnTrigger = selectedCustomersCount > 0;

  useEffect(() => {
    // تابع برای به روزرسانی state هنگام تغییر localStorage
    const handleStorageChange = () => {
      setSelectedCustomersCount(getSelectedCustomersCount());
    };

    // اضافه کردن event listener برای تغییرات localStorage
    window.addEventListener("storage", handleStorageChange);

    // همچنین یک interval برای چک کردن تغییرات تنظیم می‌کنیم
    // (برای مواردی که تغییر در همان تب اتفاق می‌افتد)
    const intervalId = setInterval(() => {
      const newCount = getSelectedCustomersCount();
      if (newCount !== selectedCustomersCount) {
        setSelectedCustomersCount(newCount);
      }
    }, 100);

    // تمیز کردن event listener و interval هنگام unmount
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(intervalId);
    };
  }, [selectedCustomersCount]);

  return (
    <div>
      {/* ======================= */}
      <div>
        <div className="border-2 border-[#0000001A] shadow-md mx-4 py-5 px-4 rounded-xl">
          <div className="flex gap-2 items-center">
            <img src={textContent} alt="textContent" />
            <p className="text-base text-[#2D0A48] font-semibold">
              محتوای پیام
            </p>
          </div>
          {/* ==== */}
          <div className="text-sm font-semibold text-[#000000E5] rounded-xl shadow-md mt-5 p-4 bg-[#FFEA8080] border-2 border-[#8F6C1A33]">
            <p>سلام عزیزم</p>
            {localStorage.getItem("selectedLoyaltyTextSMS") ? (
              <p>{localStorage.getItem("selectedLoyaltyTextSMS")}</p>
            ) : (
              <p>فعالیتم رو شروع کردم منتظر حضور گرمت هستم</p>
            )}

            {localStorage.getItem("selectedLoyaltyThankSMS") && (
              <p>{localStorage.getItem("selectedLoyaltyThankSMS")}</p>
            )}

            {localStorage.getItem("selectedLoyaltyNameSMS") && (
              <p>{localStorage.getItem("selectedLoyaltyNameSMS")}</p>
            )}

            {isNumber && (
              <p>{localStorage.getItem("selectedLoyaltyNumberSMS")}</p>
            )}
          </div>
          {/* =========== */}
          <div className="mt-4">
            {/* ===number=== */}
            <div
              className="flex items-center gap-2"
              onClick={() => setIsNumber(!isNumber)}
            >
              {isNumber ? (
                <img src={tick} alt="tick" />
              ) : (
                <img src={emptyTick} alt="emptyTick" />
              )}

              <p className="text-sm text-[#76558F]">شماره تماس قرار گیرد</p>
            </div>
            {/* ===card=== */}
            <div
              className="flex items-center gap-2 my-4"
              onClick={() => setIsBusinessCard(!isBusinessCard)}
            >
              {isBusinessCard ? (
                <img src={tick} alt="tick" />
              ) : (
                <img src={emptyTick} alt="emptyTick" />
              )}

              <p className="text-sm text-[#76558F]">
                لینک کارت ویزیت قرار گیرد
              </p>
            </div>
          </div>
          <p className="text-[#2D0A48] text-sm ">
            در صورت عدم انتخاب محتوا توسط شما , سیستم الگوی اول را به صورت
            پیشفرض در نظر خواهد گرفت.
          </p>
          {/* ========== */}
          <div className="w-full">
            <button
              onClick={() => setIsSMSTypeOpen(true)}
              className="w-full rounded-full text-center h-12 mt-4 bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white font-semibold text-base"
            >
              انتخاب محتوای پیام
            </button>
          </div>
        </div>

        <div className="mt-9">
          <ul className="list-disc px-11 text-[#2D0A48] text-base font-semibold">
            <li className="flex items-center gap-2">
              <p>انتخاب مشتریان</p>
              <p>{`(${selectedCustomersCount})`}</p>
            </li>
          </ul>
          <CustomerCardSMS />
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
            onClick={() => setIsSubmitModalOpen(true)}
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
        {isSMSTypeOpen && (
          <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
            <div className=" bg-white w-[95%] max-w-lg max-h-[95lvh] rounded-2xl p-4 overflow-y-scroll">
              <SelectLoyaltySMSContent
                onClick={() => setIsSMSTypeOpen(false)}
              />
            </div>
          </div>
        )}

        {isSubmitModalOpen && (
          <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
            <div className="relative bg-white w-[95%] max-w-lg max-h-[600px] rounded-2xl p-4 overflow-y-scroll">
              <div
                onClick={() => setIsSubmitModalOpen(false)}
                className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
              >
                X
              </div>
              <SubmitLoyaltySMSContext
                onclick={() => setIsSubmitModalOpen(false)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoyaltySMS;
