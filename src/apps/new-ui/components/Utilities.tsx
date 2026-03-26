import UtilitiesIcon from "../assets/Utilities.svg";
import LoyaltyClub from "../assets/LoyaltyClub.png";
import smsPic from "../assets/sms.png";
import Nail from "../assets/Nail.png";
import Report from "../assets/Report.png";
import Discount from "../assets/Discount.png";
import AccountingCard from "../assets/AccountingCard.png";
import questionMark from "../assets/Q.svg";
import { Link } from "react-router-dom";
import { useState } from "react";
import AddCustomer from "./AppointmentComponents/AddCustomer";

const Utilities = () => {
  const [accountingMood] = useState(true);
  const [isCustomerOpen, setIsCustomerOpen] = useState(false);
  // const [accountingMood, setAccountingMood] = useState(false);
  return (
    <div className="w-full flex flex-col mt-8 items-center justify-center min-h-10">
      <div className="w-full max-w-2xl flex flex-col items-center justify-between px-2">
        {/* ============ */}
        <Link
          to={"/"}
          className="w-full flex gap-2 items-center justify-start mb-2"
        >
          <img src={UtilitiesIcon} alt="Utilities icon" className="w-7 h-7" />
          <p className="text-[#76558F] text-xl">کاربردی‌ها</p>
        </Link>

        <div
          onClick={() => setIsCustomerOpen(true)}
          className="mb-2 w-full cursor-pointer"
        >
          <img src={LoyaltyClub} alt="LoyaltyClub" className="w-full" />
        </div>

        <Link to={"/sms-kadeh"} className="mb-2 w-full cursor-pointer">
          <img src={smsPic} alt="sms kadeh" className="w-full rounded-xl" />
        </Link>

        <div className="flex gap-2 mb-2">
          <Link to={"/report-all"}>
            {" "}
            <img src={Report} alt="Report" className="rounded-lg" />
          </Link>{" "}
          <Link to={"/"}>
            {" "}
            <img src={Discount} alt="Discount" className="rounded-lg" />
          </Link>{" "}
          <Link to={"/"}>
            <img src={Nail} alt="Nail" className="rounded-lg" />
          </Link>
        </div>

        <div className="w-full relative">
          <img src={AccountingCard} alt="Accounting Card" className="w-full" />

          {accountingMood ? (
            <div className="absolute inset-0 flex flex-col justify-center items-start p-4 pr-[8%] sm:p-6 text-white">
              <p
                className="text-xl s:text-3xl font-bold mb-1"
                style={{ textShadow: "0 2px 3px rgba(0,0,0,0.5)" }}
              >
                با اشتراک حسـابـداری
              </p>
              <p
                className="text-sm s:text-lg text-white/90 mb-4 sm:mb-6"
                style={{ textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}
              >
                مدیریت آسان درآمدها و هزینه‌ها
              </p>

              <div className="flex items-center gap-1.5 w-1/2">
                <Link
                  to={"/purchase-subscription"}
                  className="bg-white text-[#000000E5] px-3 py-2 rounded-full text-xs xs:text-sm s:text-base font-medium shadow-md w-[125px] sm:w-[200px] text-center"
                >
                  خرید اشتراک
                </Link>

                <Link
                  to={"/"}
                  className="rounded-full border-2 border-white bg-white/30 p-2 flex items-center justify-center"
                >
                  <img
                    src={questionMark}
                    alt="question mark"
                    className="w-4 h-4 sm:w-5 sm:h-5"
                  />
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <div className="w-full flex">
                <div className=" flex justify-center items-center">
                  <div className="flex flex-col justify-center items-center text-white text-center p-4">
                    <p
                      className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6"
                      style={{ textShadow: "0 2px 3px rgba(0,0,0,0.5)" }}
                    >
                      حسـابـداری
                    </p>

                    <div className="flex flex-col gap-3 sm:gap-4 w-full max-w-[200px]">
                      <Link
                        to={"/"}
                        className="bg-white text-[#067A57] px-6 py-2 rounded-full text-base sm:text-lg font-medium shadow-md w-[150px] sm:w-[200px] text-center"
                      >
                        ثبت درآمد
                      </Link>

                      <Link
                        to={"/"}
                        className="bg-white text-[#C73A3A] px-6 py-2 rounded-full text-base sm:text-lg font-medium shadow-md w-[150px] sm:w-[200px] text-center"
                      >
                        ثبت هزینه
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute top-3 lef-0 flex justify-start ">
                <Link
                  to={"/"}
                  className="border-white border-2 text-white px-6 py-2 rounded-full text-base sm:text-lg font-medium shadow-md w-[150px] sm:w-[200px] text-center hover:bg-white/10 transition"
                >
                  صورت حساب
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
      {isCustomerOpen && (
        <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
          <div className="relative bg-white w-[95%] max-w-lg max-h-[600px] rounded-2xl p-4 overflow-y-scroll">
            <div
              onClick={() => setIsCustomerOpen(false)}
              className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
            >
              X
            </div>
            <AddCustomer onclick={() => setIsCustomerOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Utilities;
