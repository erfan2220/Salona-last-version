import { Plus, XIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import cardRoutes from "@card/routes";
import { appointmentRoutes } from "@/apps/appointment/routes";
import previewCard from "../../assets/previewVisitCard.png";
import makeupArtistCard from "../../assets/makeupArtistCard.png";
import salonCard from "../../assets/salonCard.png";

const Dashboard = () => {
  const navigate = useNavigate();
  return (
    <div>
      <nav className="fixed top-0 right-0  flex items-center justify-end z-[99] p-5 transition-all">
        <Link
          to={appointmentRoutes.explore}
          className="rounded-full bg-[#78788029] h-12 w-12 gap-2 text-sm flex items-center justify-center"
        >
          <XIcon className="size-5 lg:size-6" color="#999999" />
        </Link>
      </nav>
      <div className="relative h-[70px] justify-center items-center px-4 max-w-3xl mx-auto">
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
            <button
              onClick={() => navigate(`${cardRoutes.demo}`)}
              className="w-full bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] text-white font-semibold text-base py-2 px-4 mt-3 rounded-full"
            >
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
            <button
              onClick={() => navigate(`${cardRoutes.card_config_artist}`)}
              className="flex gap-2 bg-gradient-to-t mt-2 mb-3 from-[#AA00FF] to-[#D37AFF] text-white text-base font-semibold text-center py-2 rounded-full w-full items-center justify-center"
            >
              <Plus color="white" size={20} /> کارت آرایشگر
            </button>
          </div>
          <div className="w-1/2 rounded-xl bg-white shadow-lg flex flex-col items-center justify-center px-4">
            <img src={salonCard} alt="salonCard" className="rounded-xl" />
            <button
              onClick={() => navigate(`${cardRoutes.card_config_salon}`)}
              className="flex gap-2 bg-gradient-to-t mt-2 mb-3 from-[#AA00FF] to-[#D37AFF] text-white text-base font-semibold text-center py-2 rounded-full w-full items-center justify-center"
            >
              <Plus color="white" size={20} /> کارت سالن
            </button>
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
            onClick={() => navigate("/card/my-cards")}
            className="text-center text-white text-base font-semibold w-full  bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] rounded-full py-3"
          >
            کارت‌های ویزیت
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
