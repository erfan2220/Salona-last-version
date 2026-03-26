import { useGetAllCustomers } from "@/apps/new-ui/services/Customer";
import { useEffect, useState } from "react";
import searchIcon from "../../assets/appointment/Search.svg";
import microphoneIcon from "../../assets/appointment/microphone.svg";
import avatar from "../../assets/appointment/avatar.svg";
import status from "../../assets/appointment/status.svg";
import tick from "../../assets/appointment/tick.svg";
import emptyTick from "../../assets/appointment/emptyTick.svg";
import { useLocation } from "react-router-dom";
import AddCustomer from "./AddCustomer";

const CustomerCard = () => {
  const { data: customersData, isLoading, isError } = useGetAllCustomers();
  const [selectedCustomer, setSelectedCustomer] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const [selectedName, setSelectedName] = useState(
    () => localStorage.getItem("selectedName") || ""
  );
  const [selectedPhoneNumber, setSelectedPhoneNumber] = useState(
    () => localStorage.getItem("selectedPhoneNumber") || ""
  );

  const filteredCustomers = customersData?.customers?.filter((customer) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      customer.name.toLowerCase().includes(term) ||
      customer.phone_number.includes(term)
    );
  });

  const handleCustomerClick = (customerId: number | undefined) => {
    if (customerId === undefined) return;

    if (selectedCustomer === customerId) {
      setSelectedCustomer(null);
      setSelectedName("");
      setSelectedPhoneNumber("");
      localStorage.setItem("btnTrigger", "0");
    } else {
      const customer = customersData?.customers?.find(
        (c) => c.id === customerId
      );
      if (customer) {
        setSelectedCustomer(customerId);
        setSelectedName(customer.name);
        setSelectedPhoneNumber(customer.phone_number);
        localStorage.setItem("btnTrigger", "1");
      }
    }
  };

  useEffect(() => {
    localStorage.setItem("selectedName", selectedName);
    localStorage.setItem("selectedPhoneNumber", selectedPhoneNumber);
  }, [selectedName, selectedPhoneNumber]);

  const location = useLocation();
  useEffect(() => {
    return () => {
      if (!location.pathname.includes("/appointments/advance")) {
        localStorage.removeItem("selectedName");
        localStorage.removeItem("selectedPhoneNumber");
        localStorage.removeItem("btnTrigger");
      }
    };
  }, [location.pathname]);

  return (
    <div>
      {/* ========== */}
      <div className="w-full flex gap-2 px-4 mt-8 z-20">
        <div className="relative w-2/3">
          <img
            src={searchIcon}
            alt="search icon"
            className="w-[22px] h-[22px] absolute right-2 top-2"
          />
          <img
            src={microphoneIcon}
            alt="microphone icon"
            className="w-[22px] h-[22px] absolute left-2 top-2"
          />
          <input
            type="text"
            placeholder="جستجو"
            className="w-full bg-[#7878801F] py-2 rounded-full px-10 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div
          onClick={() => setIsOpen(true)}
          className="w-1/3 flex gap-1 items-center justify-center border-2 border-[#A780C3] rounded-full"
        >
          <p className="text-[#AA00FF] font-bold text-2xl">+</p>
          <p className="text-xs xs:text-sm text-[#000000E5] font-semibold">
            افزودن مشتری
          </p>
        </div>
      </div>

      {/* =============== */}
      <div className="relative h-[260px] max-w-2xl">
        <div className="w-full absolute left-0 right-0 items-center justify-center mx-auto z-10 top-0 bg-gradient-to-b from-white to-white/10 h-12" />

        {isLoading ? (
          <div className="h-[260px] flex items-center justify-center">
            <p>در حال بارگذاری...</p>
          </div>
        ) : isError ? (
          <div className="h-[260px] flex items-center justify-center">
            <p>خطا در دریافت اطلاعات مشتریان</p>
          </div>
        ) : (
          <div className="h-[260px] overflow-y-auto pb-8 pt-3">
            {(searchTerm ? filteredCustomers : customersData?.customers)?.map(
              (customer) => (
                <div
                  key={customer.id}
                  className={`flex items-center justify-between mt-4 px-4 mx-2 rounded-lg cursor-pointer ${
                    selectedCustomer === customer.id
                      ? "border-2 border-[#AA00FF] px-2 pb-3 pt-2"
                      : ""
                  }`}
                  onClick={() => handleCustomerClick(customer.id)}
                >
                  <div className="flex gap-4 items-center">
                    <div className="relative">
                      <img
                        src={
                          customer.profile_picture
                            ? `${import.meta.env.VITE_APP_API_URL}/${
                                customer.profile_picture
                              }`
                            : avatar
                        } 
                        alt="avatar"
                        className="w-[50px] h-[50px] rounded-full"
                      />
                      <img
                        src={status}
                        alt="status"
                        className="absolute top-9 -right-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <p className="">{customer.name}</p>
                      <p className="text-[#76558F] text-xs">
                        {customer.phone_number}
                      </p>
                    </div>
                  </div>
                  {selectedCustomer === customer.id ? (
                    <img src={tick} alt="selected" />
                  ) : (
                    <img src={emptyTick} alt="not selected" />
                  )}
                </div>
              )
            )}
          </div>
        )}

        <div className="w-full absolute left-0 right-0 items-center justify-center mx-auto z-10 bottom-0 bg-gradient-to-t from-white to-white/10 h-12" />
      </div>

      {isOpen && (
        <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
          <div className="relative bg-white w-[95%] max-w-lg max-h-[600px] rounded-2xl p-4 overflow-y-scroll">
            <div
              onClick={() => setIsOpen(false)}
              className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
            >
              X
            </div>
            <AddCustomer onclick={() => setIsOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerCard;
