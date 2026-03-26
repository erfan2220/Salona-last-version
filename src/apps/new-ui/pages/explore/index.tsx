import { useState } from "react";
import "./explore.css";

import AdsModal from "@appointment/components/AdsModal";
import SearchInExplore from "./+components/SearchInExplore";
import useFirebaseNotifier from "@appointment/hooks/useFirebaseNotifier";
import womanWorking from "../../assets/young-woman-working.png";
import transparentWoman from "../../assets/round.svg";
import ArrowLeft from "../../assets/arrowleft.svg";

import AppointmentExplore from "../appointments/+components/AppointmentExplore";
import TakeAppointment from "../appointments/+components/TakeAppointment";
import AppointmentSwiper from "../appointments/+components/AppointmentSwiper";
import Advertisement from "../Advertisement";
import Utilities from "../../components/Utilities";
import GiftCards from "../GiftCards";
import Events from "../Events";
import Store from "../Store";
import HowAreYouFeeling from "../HowAreYouFeeling";
import icon3 from "../../assets/QnGnN2.svg";
import alertIcon from "../../assets/alert.svg";
import { useNavigate } from "react-router-dom";
import BannerSwiper from "../BannerSwiper/BannerSwiper";
import QRCodeDisplay from "@new-ui/components/Qr-code/QRCodeDisplay.tsx";
import { appointmentRoutes } from "@/apps/appointment/routes";

const NewExplore = () => {
  useFirebaseNotifier();
  const [searchKey, setSearchKey] = useState("");
  const navigate = useNavigate();

  return (
    <div className="explore-page-wrapper flex flex-col pb-32">
      <div className="bg-gradient-to-br from-[#DFB4FF] to-[#E6C4FF]">
        <AdsModal />
        <div className="absolute flex items-center justify-between px-8 sm:px-28 top-0 left-0 right-0 z-[100]  py-3 gap-4 lg:gap-3">
          <div className="flex gap-3">
            <img src={alertIcon} alt="alert icon" />
            <img
              src={icon3}
              alt="icon3"
              onClick={() => navigate(`${appointmentRoutes.prizes}`)}
              className="cursor-pointer"
            />
          </div>
          <div className="flex gap-3">
            <QRCodeDisplay url="https://aparat.com/example" />
            
            <SearchInExplore value={searchKey} onChange={setSearchKey} />
          </div>
        </div>
        {/* =============================== */}
        <div className="relative flex items-center justify-center mt-4">
          <div className="relative w-[220px] h-[220px]">
            <img
              src={transparentWoman}
              alt="transparent"
              className="absolute rounded-full bottom-0"
            />
            <img
              src={womanWorking}
              alt="woman working"
              className="absolute bottom-0 w-[160px]"
              data-aos="fade-down"
            />
          </div>
          <div className="z-12 -mr-12">
            <p
              className="text-lg font-light text-black/85"
              data-aos="fade-down"
            >
              پشتیبانی سالونا
            </p>
            <p className="text-xs text-[#000000DE] mt-2" data-aos="fade-down">
              پاسخگوی سوالات شماست
            </p>
            <div className="relative w-[100px] mt-4">
              <button
                className=" border-2 pl-2 text-sm text-[#2D0A48] border-[#F7EEFF] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#F3E2FF80] to-[#F3E2FF] w-[100px] h-9 rounded-2xl"
                onClick={() => navigate("/aboutUs")}
              >
                ارتباط
              </button>
              <img
                src={ArrowLeft}
                alt="arrow"
                className="absolute top-1/3 left-4"
              />
            </div>
          </div>
          <div className="bg-gradient-to-t from-white to-white/0 w-full absolute h-12 bottom-0" />
        </div>
      </div>
      {/* =============================== */}
      <BannerSwiper />
      <AppointmentExplore />
      <TakeAppointment />
      <AppointmentSwiper />
      <Advertisement />
      <Utilities />
      <GiftCards />
      <Events />
      <Store />
      <HowAreYouFeeling />
      {/* =============================== */}
    </div>
  );
};

export default NewExplore;
