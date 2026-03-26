

import { useEffect } from "react";
import TabsUnderlinedDemo from "./TabsUnderlinedDemo";

const VisitCardConfig = () => {
  useEffect(() => {
    return () => {
      if (!window.location.pathname.includes("/appointments/advance")) {
        localStorage.removeItem("sendSMS");
       
      }
    };
  }, []);
  return (
    <div className="max-w-2xl items-center justify-center mx-auto mb-8">
      <div className="flex h-[70px] justify-center">
        <div className="w-[190px] h-[24px] font-vazirmatn font-medium text-[20px] leading-[24px] mt-[10px] text-[#AA00FF] self-center">
          ثبت کارت ویزیت آنلاین 
        </div>
      </div>
      <TabsUnderlinedDemo />
    </div>
  );
};

export default VisitCardConfig;
