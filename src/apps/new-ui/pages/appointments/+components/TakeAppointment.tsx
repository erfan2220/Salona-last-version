import { Link } from "react-router-dom";
import flashIcon from "../../../assets/Flash.svg";
import optionIcon from "../../../assets/Option.svg";
import { appointmentRoutes } from "@/apps/appointment/routes";
// import requestIcon from "../../../assets/request.svg";

const TakeAppointment = () => {
  return (
    <div className="w-full flex flex-col my-4 mt-6 items-center justify-center min-h-10">
      <div className="w-full max-w-2xl flex flex-row items-center text-[#AA00FF] justify-around px-2">
        <Link
          to={`${appointmentRoutes.quickAppointment}`}
          className="flex flex-row items-center justify-center gap-1 sm:px-[40%] s:px-[7%] xs:px-[5%] px-[3%] py-1 rounded-full border-2 border-[#AA00FF] transition-colors"
        >
          <img src={flashIcon} alt="flash icon" className="w-6 h-6" />
          <p className="text-xs font-medium">نوبت سریع</p>
        </Link>

        <Link
          to={`${appointmentRoutes.advanceAppointment}`}
          className="flex flex-row items-center justify-center gap-1 sm:px-[40%] s:px-[7%] xs:px-[5%] px-[3%] py-1 rounded-full border-2 border-[#AA00FF] transition-colors"
        >
          <img src={optionIcon} alt="option icon" className="w-6 h-6" />
          <p className="text-xs font-medium">نوبت پیشرفته</p>
        </Link>

        <Link
          to={"/"}
          className="flex flex-row h-9 items-center justify-center gap-1 sm:px-[40%] s:px-[7%] xs:px-[6%] px-[4%] py-1 rounded-full border-2 border-[#AA00FF] transition-colors"
        >
          {/* <img src={requestIcon} alt="request icon" className="w-4 h-4" /> */}
          <p className="text-xs font-medium ">درخواست‌ها</p>
        </Link>
      </div>
    </div>
  );
};

export default TakeAppointment;
