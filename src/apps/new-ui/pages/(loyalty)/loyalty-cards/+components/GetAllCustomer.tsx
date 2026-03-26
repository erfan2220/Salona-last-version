import { useGetAllCustomers } from "@/apps/new-ui/services/Customer";
import { X } from "lucide-react";
import { useState } from "react";
import searchIcon from "../../../../assets/appointment/Search.svg";
import microphoneIcon from "../../../../assets/appointment/microphone.svg";
import status from "../../../../assets/appointment/status.svg";
import { ICustomer } from "@/apps/appointment/utils/types";
// GetAllCustomer.tsx
const GetAllCustomer = ({
  setSelectedCustomerID,
  setSelectedCustomerName,
  setSelectedCustomerPhone,
  onclick,
}: {
  onclick: () => void;
  setSelectedCustomerID: (id: number) => void;
  setSelectedCustomerName: (name: string) => void;
  setSelectedCustomerPhone: (phone: string) => void;
}) => {
  const { data: customersData } = useGetAllCustomers();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCustomers = customersData?.customers?.filter((customer) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      customer.name.toLowerCase().includes(term) ||
      customer.phone_number.includes(term)
    );
  });

  const onSelect = (customer: ICustomer) => {
    // همه propها را صدا بزن
    setSelectedCustomerID(customer.id!);
    setSelectedCustomerName(customer.name);
    setSelectedCustomerPhone(customer.phone_number);
    onclick(); // بستن مودال
  };

  return (
    <div className="fixed inset-0 z-[1000] w-full h-screen bg-black/50 flex items-center justify-center">
      <div className="relative mx-auto w-full bg-white max-w-3xl rounded-2xl px-4 py-5 max-h-[90vh] flex flex-col">
        <div
          onClick={onclick}
          className="absolute top-2 right-2 rounded-full bg-[#78788029] p-1.5 cursor-pointer"
        >
          <X color="#999999" size={28} />
        </div>

        <div className="text-base text-[#AA00FF] text-center font-semibold my-5">
          انتخاب مشتری
        </div>

        <div className="relative w-full mb-4">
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

        <div className="overflow-y-auto flex-1">
          {filteredCustomers?.map((customer) => (
            <div
              key={customer.id}
              onClick={() => onSelect(customer)} // استفاده از تابع onSelect
              className="flex-1 max-w-3xl flex px-4 py-1 items-center justify-between gap-2 border-b-2 border-[#0000001A] cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <div className="relative">
                  <img
                    src={`${import.meta.env.VITE_APP_API_URL}/${
                      customer.profile_picture
                    }`}
                    alt="avatar"
                    className="w-[50px] h-[50px] rounded-full"
                  />
                  <img
                    src={status}
                    alt="status"
                    className="absolute top-9 -right-2"
                  />
                </div>
                <div className="flex flex-col p-3 text-center text-sm ">
                  <p className="text-[#2D0A48] text-base font-semibold">
                    {customer.name}
                  </p>
                  <p className="text-sm text-[#76558F]">
                    {customer.phone_number}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onclick}
          className="w-full mx-auto mt-4 bg-white py-2 border-2 border-[#A780C3] text-lg rounded-full text-[#A780C3] font-semibold"
        >
          بستن
        </button>
      </div>
    </div>
  );
};

export default GetAllCustomer;