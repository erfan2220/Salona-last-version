import { useEffect } from "react";
import TabsUnderlinedDemo from "../../components/TabsUnderlinedDemo";
import Accounting from "./+components/Accounting";
// import Information from "./+components/Information";
// import DiscountPart from "./+components/DiscountPart";
// import LoyaltySMS from "./+components/LoyaltySMS";

const tabs = [
    { name: "نوبت و ترمیم", value: "نوبت و ترمیم", content: "first tab" },
    { name: "حسابداری", value: "حسابداری", content: Accounting },
    { name: "در یک نگاه", value: "در یک نگاه", content: "third tab" },
];

const ReportAll = () => {
  useEffect(() => {
    return () => {
      if (!window.location.pathname.includes("/report-all")) {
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
          گزارش کلی
        </div>
      </div>
      <TabsUnderlinedDemo tabs={tabs} />
      <div className="fixed bg-gradient-to-b from-white to-white/20 max-w-[660px] w-full mx-auto z-10 top-28 h-12" />
    </div>
  );
};

export default ReportAll;
