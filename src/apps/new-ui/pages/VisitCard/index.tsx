import previewCard from "../../assets/visitCard/previewVisitCard.png";
import makeupArtistCard from "../../assets/visitCard/makeupArtistCard.png";
import makeupArtistGirl from "../../assets/visitCard/makeupArtistGirl.png";
import forMen from "../../assets/visitCard/men.png";
import makeupSalon from "../../assets/visitCard/salons.png";
import salonCard from "../../assets/visitCard/salonCard.png";
import venusIcon from "../../assets/visitCard/venusIcon.svg";
import marsIcon from "../../assets/visitCard/marsIcon.svg";
import salonIcon from "../../assets/visitCard/salonIcon.svg";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const VisitCard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      if (!window.location.pathname.includes("/visit-card/config")) {
        localStorage.removeItem("salonNameDesignCard");
        localStorage.removeItem("phoneNumberDesignCard");
        localStorage.removeItem("cardNumberDesignCard");
        localStorage.removeItem("introduceTextDesignCard");
        localStorage.removeItem("isProvinceSelectedDesignCard");
        localStorage.removeItem("isCitySelectedDesignCard");
        localStorage.removeItem("searchTermDesignCard");
        localStorage.removeItem("searchTermCityDesignCard");
        localStorage.removeItem("telegramDesignCard");
        localStorage.removeItem("instagramDesignCard");
        localStorage.removeItem("addressDesignCard");
        localStorage.removeItem("whatsUpDesignCard");
        localStorage.removeItem("selectedPhysicalCardIDDesignCard");
        localStorage.removeItem("isCheckedDesignCard");
        localStorage.removeItem("isPhysicalCardOpenDesignCard");
        localStorage.removeItem("selectedProvinceDesignCard");
        localStorage.removeItem("selectedCityDesignCard");
      }
    };
  }, []);

  return (
    <div className="w-full max-w-2xl items-center justify-center mx-auto pb-28">
      <div className="relative h-[70px] justify-center items-center px-4">
        <div className="fixed bg-white top-0 right-0 left-0 justify-center pb-4 font-vazirmatn font-medium text-[20px] leading-[24px] pt-8 text-center text-[#AA00FF] self-center">
          کارت ویزیت آنلاین
        </div>
        {/* ===================================== */}
        <div className="flex mt-24 items-center justify-between bg-gradient-to-l from-[#F1D5FE] to-[#FFFFFF] rounded-xl border-[#F1D5FE] border-2 shadow-md">
          <div className="py-4 pr-4 w-full">
            <h4 className="text-[#000000] text-[14px] font-medium">
              پیش نمایش کارت های ویزیت
            </h4>
            <p className="text-[#000000DE] text-sm mt-2">
              با مشاهده پیش نمایش کارت ویزیت ها در این بخش می توانید طراحی مطابق
              با سلیقه خود را پیدا کنید
            </p>
            <button className="w-full bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] text-white font-semibold text-base py-2 px-4 mt-3 rounded-full">
              دیدن پیش نمایش
            </button>
          </div>
          <div className="w-full flex justify-center">
            <img src={previewCard} alt="previewCard" className="object-cover" />
          </div>
        </div>
        {/* ===================================== */}
        <div className="flex gap-2 items-center justify-center mt-4">
          <div className="w-1/2 rounded-xl bg-white shadow-lg flex flex-col items-center justify-center px-4">
            <img
              src={makeupArtistCard}
              alt="makeupArtistCard"
              className="rounded-xl"
            />
            <button className="flex gap-2 bg-gradient-to-t mt-2 mb-3 from-[#AA00FF] to-[#D37AFF] text-white text-base font-semibold text-center py-2 rounded-full w-full items-center justify-center">
              <Plus color="white" size={20} /> کارت آرایشگر
            </button>
          </div>
          <div className="w-1/2 rounded-xl bg-white shadow-lg flex flex-col items-center justify-center px-4">
            <img src={salonCard} alt="salonCard" className="rounded-xl" />
            <button className="flex gap-2 bg-gradient-to-t mt-2 mb-3 from-[#AA00FF] to-[#D37AFF] text-white text-base font-semibold text-center py-2 rounded-full w-full items-center justify-center">
              <Plus color="white" size={20} /> کارت سالن
            </button>
          </div>
        </div>
        {/* ===================================== */}
        <div className="flex flex-col gap-4 mt-8 text-lg text-[#2D0A48] font-semibold pb-28">
          <div className="w-full border-2 border-[#0000001A] shadow-md rounded-2xl flex items-center justify-between pr-4 h-[140px]">
            <img src={venusIcon} alt="venusIcon" />
            <p>ویژه‌ی خانم‌ها</p>
            <img
              src={makeupArtistGirl}
              alt="makeupArtistGirl"
              className=" h-[140px]"
            />
          </div>
          <div className="w-full border-2 border-[#0000001A] shadow-md rounded-2xl flex items-center justify-between pr-4 h-[140px]">
            <img src={marsIcon} alt="marsIcon" />
            <p>ویژه‌ی آقایان</p>
            <img src={forMen} alt="forMen" className=" h-[140px]" />
          </div>
          <div className="w-full border-2 border-[#0000001A] shadow-md rounded-2xl flex items-center justify-between pr-4 h-[140px]">
            <img src={salonIcon} alt="salonIcon" />
            <p>ویژه‌ی سالن‌ها</p>
            <img src={makeupSalon} alt="makeupSalon" className=" h-[140px]" />
          </div>
        </div>
      </div>
      {/* ===================================== */}
      <div className="fixed flex items-center gap-4 bottom-4 right-0 left-0 mx-auto max-w-2xl px-4">
        <button
          onClick={() => navigate("/")}
          className="text-center text-[#76558F] text-base font-semibold w-full border-2 border-[#A780C3] bg-white rounded-full py-3"
        >
          بستن
        </button>
        <button
          onClick={() => navigate("/visit-card/previous")}
          className="text-center text-white text-base font-semibold w-full  bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] rounded-full py-3"
        >
          کارت‌های ویزیت
        </button>
      </div>
    </div>
  );
};

export default VisitCard;
