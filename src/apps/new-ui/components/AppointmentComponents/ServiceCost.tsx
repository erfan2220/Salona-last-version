import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const ServiceCost = () => {
  const [selectedCost, setSelectedCost] = useState<string>(
    () => localStorage.getItem("serviceCost") || ""
  );
  const location = useLocation();
  useEffect(() => {
    localStorage.setItem("serviceCost", selectedCost);
  }, [selectedCost]);

  // ====reset when left the advance turn====
  useEffect(() => {
    return () => {
      if (!location.pathname.includes("/appointments/advance")) {
        localStorage.removeItem("serviceCost");
      }
    };
  }, [location.pathname]);

  return (
    <div className="px-4">
      <div className="relative w-full border-2 mt-10 border-[#76558F] rounded-full p-2">
        <span className="text-[#2D0A48] text-sm font-semibold absolute right-4 -top-3.5 bg-white z-10 px-2">
          هزینه خدمات
        </span>

        <input
          type="number"
          value={selectedCost}
          placeholder=""
          className="w-full py-1 outline-none"
          onChange={(cost) => setSelectedCost(cost.target.value)}
        />

        <span className="text-[#76558F] text-base font-semibold absolute -left-0.5 rounded-full -top-0.5 border-2 border-[#76558F] bg-white z-10 px-6 py-3">
          تومان
        </span>
      </div>
    </div>
  );
};

export default ServiceCost;
