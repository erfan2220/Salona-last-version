import { useEffect, useState } from "react";
import Buttons from "../../../components/AppointmentComponents/Buttons";
import CustomerCard from "../../../components/AppointmentComponents/CustomerCard";
import ServiceCost from "../../../components/AppointmentComponents/ServiceCost";
import Services from "../../../components/AppointmentComponents/Services";

interface InformationProps {
  onNext?: () => void;
}

const Information = ({ onNext }: InformationProps) => {
  const [btnTrigger, setBtnTrigger] = useState(true);

  useEffect(() => {
    const checkLocalStorage = () => {
      const hasName = localStorage.getItem("selectedName")?.trim() !== "";
      const hasCost = localStorage.getItem("serviceCost")?.trim() !== "";
      const hasTitle = localStorage.getItem("serviceTitle")?.trim() !== "";

      setBtnTrigger(!(hasName && hasCost && hasTitle));
    };

    checkLocalStorage();

    const intervalId = setInterval(checkLocalStorage, 500);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const handleClick = () => {
    console.log("ارسال اطلاعات...");
    if (onNext) {
      onNext();
    }
  };

  return (
    <div className="mb-32">
      <CustomerCard />
      <Services />
      <ServiceCost />
      <Buttons onclick={handleClick} disable={btnTrigger} completed={true} />
    </div>
  );
};

export default Information;