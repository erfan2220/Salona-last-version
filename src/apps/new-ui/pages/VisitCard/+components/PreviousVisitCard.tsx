import { Plus, PlusIcon } from "lucide-react";
import noticeVisitCard from "../../../assets/visitCard/noticeVisitCard.svg";
import qrCode from "../../../assets/visitCard/qrCode.png";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Download, Eye, Trash } from "lucide-react";
import { visitCards } from "./CardsDesign";

const PreviousVisitCard = () => {
  const navigate = useNavigate();
  const storedData = localStorage.getItem("accounts");
  let accountNumber = "";
  if (storedData) {
    const accounts = JSON.parse(storedData);
    const firstKey = Object.keys(accounts)[0];
    accountNumber = accounts[firstKey].user_id;
  }
  const [IsButtonSelected, setIsButtonSelected] = useState<
    "makeupArtist" | "salon"
  >("makeupArtist");
  const [isOpen, setIsOpen] = useState(false);
  const [idSelected, setIdSelected] = useState(0);

  const [isActive, setIsActive] = useState(false);

  const makeupCard = visitCards.filter(
    (card) => card.cardFor === "makeupArtist"
  );
  const salonCard = visitCards.filter((card) => card.cardFor === "salon");

  return (
    <div className="w-full max-w-2xl items-center justify-center mx-auto pb-28">
      <div className="relative h-[70px] justify-center items-center">
        <div className="fixed bg-white top-0 right-0 left-0 justify-center pb-4 font-vazirmatn font-medium text-[20px] leading-[24px] pt-8 text-center text-[#AA00FF] self-center">
          کارت‌های ویزیت
        </div>
        <span className="flex items-center justify-center text-sm font-bold text-[#2D0A48] mt-20">
          شناسه مشترک: {accountNumber}
        </span>
        {/* ======================================= */}
        {visitCards.length === 0 ? (
          <div className="px-8 flex flex-col items-center justify-center gap-5 mt-12">
            <img src={noticeVisitCard} alt="noticeVisitCard" />
            <p className="text-center text-[#00000099] text-2xl">
              تاکنون کارت ویزیت آنلاین ایجاد نکرده اید
            </p>
            <button
              onClick={() => navigate("/visit-card/config")}
              className="bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] text-center py-3 text-white font-semibold text-lg gap-2 flex items-center justify-center rounded-full w-[270px]"
            >
              <Plus color="white" strokeWidth={3} size={20} /> ایجاد کارت ویزیت
            </button>
          </div>
        ) : (
          <div>
            <div className="px-4 w-full py-1 flex items-center gap-4 justify-center mt-4 bg-[#FCF7FF]">
              <button
                onClick={() => setIsButtonSelected("makeupArtist")}
                className={` rounded-lg font-semibold text-lg py-2 text-center w-full ${
                  IsButtonSelected === "makeupArtist"
                    ? "bg-white text-[#AA00FF]"
                    : "bg-[#FCF7FF] text-[#2D0A48]"
                }`}
              >
                کارت آرایشگر
              </button>
              <button
                onClick={() => setIsButtonSelected("salon")}
                className={` rounded-lg font-semibold text-lg py-2 text-center w-full ${
                  IsButtonSelected === "salon"
                    ? "bg-white text-[#AA00FF]"
                    : "bg-[#FCF7FF] text-[#2D0A48]"
                }`}
              >
                کارت سالن
              </button>
            </div>

            {IsButtonSelected === "makeupArtist" ? (
              <div className="flex flex-wrap gap-4 mt-8 items-center justify-center w-full">
                {makeupCard.map((card) => (
                  <div
                    key={card.id}
                    onClick={() => {
                      setIsOpen(true);
                      setIdSelected(card.id);
                    }}
                    className="p-4 bg-white border-2 border-[#F7EEFF] shadow-md rounded-xl flex flex-col gap-4 text-[#2D0A48] text-base font-semibold items-center justify-center"
                  >
                    <img
                      src={card.banner}
                      alt={card.name}
                      className="w-[155px] h-[150px]"
                    />
                    <p>{card.name}</p>
                  </div>
                ))}
              </div>
            ) : (
              IsButtonSelected === "salon" && (
                <div className="flex flex-wrap gap-4 mt-8 items-center justify-center w-full">
                  {salonCard.map((card) => (
                    <div
                      key={card.id}
                      onClick={() => {
                        setIsOpen(true);
                        setIdSelected(card.id);
                      }}
                      className="p-4 bg-white border-2 border-[#F7EEFF] shadow-md rounded-xl flex flex-col gap-4 text-[#2D0A48] text-base font-semibold items-center justify-center"
                    >
                      <img
                        src={card.banner}
                        alt={card.name}
                        className="w-[155px] h-[150px]"
                      />
                      <p>{card.name}</p>
                    </div>
                  ))}
                </div>
              )
            )}
            {/* ==================================== */}
          </div>
        )}
        <div className="w-full flex items-center gap-4 px-4 my-8">
          <button
            onClick={() => navigate("/visit-card")}
            className="text-lg font-semibold text-[#76558F] border-2 mb-8 border-[#A780C3] rounded-full bg-white py-2 w-full"
          >
            بستن
          </button>
          <button
            onClick={() => navigate("/visit-card/config")}
            className="text-lg flex gap-2 justify-center items-center font-semibold text-white mb-8  rounded-full bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] py-2 w-full"
          >
            <PlusIcon/>
            ایجاد کارت ویزیت
          </button>
        </div>

        {isOpen && (
          <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
            <div className="relative bg-white w-[95%] max-w-lg max-h-[650px] rounded-2xl p-4 overflow-y-scroll">
              <div
                onClick={() => setIsOpen(false)}
                className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
              >
                X
              </div>
              <p className="text-center text-[#AA00FF] text-lg font-semibold">
                جزییات کارت
              </p>
              {/* ====================================== */}
              {(() => {
                const selectedCard = visitCards.find(
                  (card) => card.id === idSelected
                );
                if (!selectedCard) return null;
                return (
                  <div>
                    <div className="w-full flex items-start justify-center gap-4 mt-4">
                      <div className="w-1/3 flex flex-col items-start justify-center gap-4">
                        <div className="w-full flex items-center justify-center gap-2 mt-4">
                          <button
                            onClick={() => setIsActive(!isActive)}
                            className={`relative border w-16 h-8 rounded-full transition-colors duration-300 ${
                              isActive ? "bg-[#AA00FF]" : "bg-[#FCF7FF]"
                            }`}
                          >
                            <div
                              className={`absolute top-1 w-8 h-6 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                                isActive ? "-translate-x-7" : "-translate-x-1"
                              }`}
                            ></div>
                          </button>
                          <p className="">{isActive ? "فعال" : "غیرفعال"}</p>
                        </div>
                        <div className="bg-white text-base font-semibold text-[#2D0A48] p-4 shadow-lg rounded-xl border-2 border-[#0000000c] w-[120px] h-[96px] flex flex-col items-center justify-center">
                          <p className="text-[#AA00FF]">7</p>
                          <p>بازدید روز</p>
                        </div>
                        <div className="bg-white text-base font-semibold text-[#2D0A48] p-4 shadow-lg rounded-xl border-2 border-[#0000000c] w-[120px] h-[96px] flex flex-col items-center justify-center">
                          <p className="text-[#AA00FF]">38</p>
                          <p>بازدید هفته</p>
                        </div>
                        <div className="bg-white text-base font-semibold text-[#2D0A48] p-4 shadow-lg rounded-xl border-2 border-[#0000000c] w-[120px] h-[96px] flex flex-col items-center justify-center">
                          <p className="text-[#AA00FF]">700</p>
                          <p>بازدید ماه</p>
                        </div>
                      </div>
                      <div className="w-2/3">
                        <img
                          src={selectedCard.completedBanner}
                          alt={selectedCard.name}
                          className="object-contain w-full h-[400px]"
                        />
                      </div>
                    </div>
                    <div className="w-full text-[#2D0A48] font-semibold bg-[#FCF7FF] py-2 text-base rounded-2xl flex justify-between items-center px-6 mt-6">
                      <p>باقی‌مانده اشتراک</p>
                      <p>
                        <b className="text-[#AA00FF] text-lg">380</b> روز
                      </p>
                    </div>

                    <div className="w-full text-[#2D0A48] font-semibold bg-[#FCF7FF] py-2 text-base rounded-2xl flex justify-between items-center px-6 mt-6">
                      <p>لینک کوتاه</p>
                      <p>
                        <b className="text-[#AA00FF] text-lg">
                          https://18c.ir/query
                        </b>
                      </p>
                    </div>

                    <div className="flex gap-4 items-center w-full">
                      <img src={qrCode} alt="qrCode" width={180} />
                      <div className="flex flex-col items-center justify-center gap-2 w-full">
                        <button className="flex gap-2 items-center justify-center text-center border-2 border-[#A780C3] text-sm font-medium rounded-full text-[#2D0A48] py-2 w-full">
                          {" "}
                          <Download color="#76558F" size={20} /> دانلود کیو آر
                          کد
                        </button>
                        <button className="flex gap-2 items-center justify-center text-center border-2 border-[#A780C3] text-sm font-medium rounded-full text-[#2D0A48] py-2 w-full">
                          {" "}
                          <Eye color="#76558F" size={20} /> نمایش کارت ویزیت
                        </button>
                      </div>
                    </div>
                    <button className="flex gap-2 items-center justify-center text-center border-2 bg-[#C73A3A0D] mt-4 border-[#C73A3A] text-sm font-medium rounded-full text-[#C73A3A] py-2 w-full">
                      {" "}
                      <Trash color="#C73A3A" size={20} /> حذف کارت ویزیت
                    </button>
                    <div className="text-sm text-[#2D0A48] font-semibold flex items-center justify-center gap-2 mt-2 mb-4">
                      <p>تاریخ ساخت: </p>
                      <p> 19 : 43 : 14</p>
                      <p>01 مرداد 1404</p>
                    </div>
                    <div className="w-full px-4 flex items-center gap-4">
                      <button
                        onClick={() => setIsOpen(false)}
                        className="w-1/3 h-12 border-2 border-[#A780C3] text-[#76558F] bg-white text-lg font-semibold text-center rounded-full"
                      >
                        بستن
                      </button>
                      <button className="w-2/3 h-12 bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-lg font-semibold text-center text-white rounded-full">
                        ویرایش کارت ویزیت
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviousVisitCard;
