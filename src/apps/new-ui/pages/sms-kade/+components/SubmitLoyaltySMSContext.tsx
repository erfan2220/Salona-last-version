import React, { useState } from "react";
import smsIcon from "../../../assets/smsKade/smsOk.svg";
import smsOKIcon from "../../../assets/smsKade/smsLine.svg";

interface Props {
  onclick: () => void;
}

const SubmitLoyaltySMSContext: React.FC<Props> = ({ onclick }) => {
  const [isSentSMSOpen, setIsSentSMSOpen] = useState(false);

  const counterSMS = Number(localStorage.getItem("counterLoyaltySMS") || "0");
  const customersCount = Number(
    localStorage.getItem("selectedCustomersCount") || "0"
  );

  return (
    <div>
      <div className="flex flex-col items-center justify-center px-2">
        {/* ======= pic========= */}
        <div className="mt-4  rounded-full cursor-pointer">
          <img
            src={smsIcon}
            alt="sms Icon"
            className="z-20 w-full h-full rounded-full object-cover"
          />
        </div>

        <p className="text-[#2D0A48] text-lg font-semibold">
          آیا اطلاعات زیر را تایید می نمایید ؟
        </p>
        <div className="flex flex-col gap-2 mt-8">
          <p className="text-base font-semibold text-[#2D0A48]">متن پیام :</p>
          <div className="bg-[#FFEA8080] border-2 border-[#8F6C1A33] p-4 rounded-xl text-[#000000E5] text-sm font-semibold">
            <p>سلام عزیزم</p>
            <p>{localStorage.getItem("selectedLoyaltyTextSMS")}</p>
            <p>{localStorage.getItem("selectedLoyaltyThankSMS")}</p>
            <p>{localStorage.getItem("selectedLoyaltyNameSMS")}</p>
            <p>{localStorage.getItem("selectedLoyaltyNumberSMS")}</p>
          </div>
        </div>

        <div className="w-full">
          <div className="px-6 mt-8 text-[#2D0A48] text-base font-semibold">
            <p className="mb-4">
              تعداد مشتریان دریافت کننده پیامک:{" "}
              {localStorage.getItem("selectedCustomersCount")}
            </p>
            <p>تعداد کسر پیامک ها: {counterSMS * customersCount}</p>
          </div>
        </div>

        <div className="w-full flex flex-col gap-4 mt-7 mb-4">
          <button
            onClick={() => {
              setIsSentSMSOpen(true);
              // onclick()
            }}
            className="w-full h-14 bg-white border-2 border-[#AA00FF] text-lg text-[#AA00FF] text-center rounded-full"
          >
            بله
          </button>
          <button
            onClick={onclick}
            className="w-full h-14 bg-white border-2 border-[#999999] text-lg text-[#999999] text-center rounded-full"
          >
            خیر
          </button>
        </div>
      </div>
      {isSentSMSOpen && (
        <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
          <div className="relative bg-white w-[95%] max-w-lg max-h-[600px] rounded-2xl p-4 overflow-y-scroll">
            <div
              onClick={() => setIsSentSMSOpen(false)}
              className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
            >
              X
            </div>

            {/* ======================= */}
            <div className="flex flex-col items-center justify-center">
              <img src={smsOKIcon} alt="smsOKIcon" />
              <p className="mb-8 mt-4 text-[#000000E5] text-lg font-semibold">
                پیامک ها در صف ارسال قرار گرفت
              </p>
              <button
                onClick={onclick}
                className="w-full h-14 bg-white border-2 border-[#067A57] text-lg text-[#067A57] text-center rounded-full"
              >
                متوجه شدم
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubmitLoyaltySMSContext;
