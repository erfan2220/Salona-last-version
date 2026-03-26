import { useEffect } from "react";
import TabsUnderlinedDemo from "../../components/TabsUnderlinedDemo";
import Information from "./+components/Information";
import DiscountPart from "./+components/DiscountPart";
import LoyaltySMS from "./+components/LoyaltySMS";

const tabs = [
    { name: "اطلاع‌رسانی", value: "اطلاع‌رسانی", content: Information },
    { name: "تخفیف‌کده", value: "تخفیفکده", content: DiscountPart },
    { name: "پیامک وفاداری", value: "پیامک وفاداری", content: LoyaltySMS },
];

const SMSKadeh = () => {
  useEffect(() => {
    return () => {
      if (!window.location.pathname.includes("/sms-kadeh")) {
        localStorage.removeItem("selectedTextSMS");
        localStorage.removeItem("selectedThankSMS");
        localStorage.removeItem("selectedNumberSMS");
        localStorage.removeItem("selectedNameSMS");
        localStorage.removeItem("selectedLoyaltyTextSMS");
        localStorage.removeItem("selectedLoyaltyThankSMS");
        localStorage.removeItem("selectedLoyaltyNumberSMS");
        localStorage.removeItem("selectedLoyaltyNameSMS");
        localStorage.removeItem("counterLoyaltySMS");
        localStorage.removeItem("isSelectAllCustomers");
        localStorage.removeItem("counterSMS");
        localStorage.removeItem("selectedCustomersCount");
        localStorage.removeItem("selectedCustomers");
        localStorage.removeItem("selectedDiscountCost");
        localStorage.removeItem("selectedDiscountDay");
        localStorage.removeItem("selectedDiscountPercentage");
      }
    };
  }, []);
  return (
    <div className="max-w-2xl items-center justify-center mx-auto">
      <div className="relative z-10 flex h-[70px] justify-center mb-4">
        <div className="fixed bg-white py-12 block w-full max-w-2xl text-center mt-2.5 font-vazirmatn font-medium text-[20px] text-[#AA00FF] self-center">
          اس ام اس کده
        </div>
      </div>
      <TabsUnderlinedDemo tabs={tabs} />
      <div className="fixed bg-gradient-to-b from-white to-white/20 max-w-[660px] w-full mx-auto z-10 top-28 h-12" />
    </div>
  );
};

export default SMSKadeh;
