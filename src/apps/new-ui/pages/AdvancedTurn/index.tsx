import { useEffect } from "react";
import TabsUnderlinedDemo from "./+components/tabs";

const AdvancedTurn = () => {
  useEffect(() => {
    return () => {
      if (!window.location.pathname.includes("/appointments/advance")) {
        localStorage.removeItem("sendSMS");
        localStorage.removeItem("reminderSMS");
        localStorage.removeItem("reminderRepairSMS");
        localStorage.removeItem("opinionSMS");
        localStorage.removeItem("factorSMS");
        localStorage.removeItem("explainMe");
        localStorage.removeItem("explainCustomer");
        localStorage.removeItem("selectedName");
        localStorage.removeItem("selectedPhoneNumber");
        localStorage.removeItem("serviceCost");
        localStorage.removeItem("serviceTitle");
        localStorage.removeItem("appointmentTime");
        localStorage.removeItem("appointmentDate");
        localStorage.removeItem("appointmentWeekday");
        localStorage.removeItem("customerClickedID");
        localStorage.removeItem("customerClickedName");
        localStorage.removeItem("customerClickedPhoneNumber");
        localStorage.removeItem("donEditCustomer");
        localStorage.removeItem("doneAppointmentEdit");
        localStorage.removeItem("serviceTitleEdit");
        localStorage.removeItem("btnTrigger");
      }
    };
  }, []);
  return (
    <div className="max-w-2xl items-center justify-center mx-auto mb-48">
      <div className="flex h-[70px] justify-center">
        <div className="w-[143px] h-[24px] font-vazirmatn font-medium text-[20px] leading-[24px] mt-[10px] text-[#AA00FF] self-center">
          نوبت پیشرفته
        </div>
      </div>
      <TabsUnderlinedDemo />
    </div>
  );
};

export default AdvancedTurn;
