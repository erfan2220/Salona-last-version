import { useGetAllCustomers } from "@/apps/new-ui/services/Customer";
import { useEffect, useState } from "react";
import searchIcon from "../../../assets/appointment/Search.svg";
import microphoneIcon from "../../../assets/appointment/microphone.svg";
import avatar from "../../../assets/appointment/avatar.svg";
import status from "../../../assets/appointment/status.svg";
import tick from "../../../assets/appointment/tick.svg";
import emptyTick from "../../../assets/appointment/emptyTick.svg";
import { ICustomer } from "@/apps/appointment/utils/types";

const CustomerCardSMS = () => {
  const { data: customersData, isLoading, isError } = useGetAllCustomers();
  const [selectAll, setSelectAll] = useState(false);
  const [selectedCustomersCount, setSelectedCustomersCount] = useState(0);

  //  ==========customer selected array===========
  const [selectedCustomers, setSelectedCustomers] = useState<
    { customerName: string; phoneNumber: string; id: number }[]
  >(() => {
    const saved = localStorage.getItem("selectedCustomers");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "selectedCustomers",
      JSON.stringify(selectedCustomers)
    );

    const count = selectedCustomers.length;
    setSelectedCustomersCount(count);
    localStorage.setItem("selectedCustomersCount", count.toString());

    const totalCustomers = customersData?.customers?.length || 0;
    const isAllSelected = totalCustomers > 0 && count === totalCustomers;
    localStorage.setItem("isSelectAllCustomers", JSON.stringify(isAllSelected));
  }, [selectedCustomers, customersData]);

  // =====listen to isSelectAllCustomers========
  useEffect(() => {
    const checkSelectAllStatus = () => {
      const isSelectAll = localStorage.getItem("isSelectAllCustomers");
      if (isSelectAll) {
        setSelectAll(isSelectAll === "true");
      }
    };

    // =====initial check=========
    checkSelectAllStatus();

    // ===add event listener for localstorage====
    const handleStorageChange = () => {
      checkSelectAllStatus();
    };
    window.addEventListener("storage", handleStorageChange);

    //  ====set interval for check change===
    const intervalId = setInterval(checkSelectAllStatus, 100);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(intervalId);
    };
  }, []);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredCustomers = customersData?.customers?.filter((customer) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      customer.name.toLowerCase().includes(term) ||
      customer.phone_number.includes(term)
    );
  });

  // ==========select or delete customers==============
  const handleCustomerClick = (
    customerId: number,
    name: string,
    phone: string
  ) => {
    const isAlreadySelected = selectedCustomers.some(
      (c) => c.id === customerId
    );

    if (isAlreadySelected) {
      //  ============if already exist ---> delete it=======
      setSelectedCustomers((prev) => prev.filter((c) => c.id !== customerId));
    } else {
      //  =======add new customer========
      setSelectedCustomers((prev) => [
        ...prev,
        { id: customerId, customerName: name, phoneNumber: phone },
      ]);
    }
  };

  // ========select all customers=========
  const handleSelectAll = () => {
    if (customersData?.customers) {
      const all = customersData.customers
        .filter((c: ICustomer) => c.id)
        .map((c: ICustomer) => ({
          id: c.id!,
          customerName: c.name,
          phoneNumber: c.phone_number,
        }));

      if (selectedCustomers.length === all.length) {
        // ===if select all --> empty array===
        setSelectedCustomers([]);
        setSelectAll(false);
      } else {
        //  ====otherwise select all====
        setSelectedCustomers(all);
        setSelectAll(true);
      }
    }
  };

  // ==========save in localstorage===========
  useEffect(() => {
    localStorage.setItem(
      "selectedCustomers",
      JSON.stringify(selectedCustomers)
    );
  }, [selectedCustomers]);

  console.log(selectedCustomersCount);

  return (
    <div>
      {/* ========search======= */}
      <div className="w-full flex gap-4 px-4 mt-4 z-20">
        <div className="relative w-full">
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

        {/* ====select all button========= */}
        <div
          className="w-9 h-9 rounded-lg border-2 border-[#AA00FF] bg-[#FCF7FF] flex items-center justify-center cursor-pointer"
          onClick={handleSelectAll}
        >
          {selectAll ? (
            <div className="bg-[#AA00FF] w-6 h-6 rounded-md" />
          ) : (
            <div className="bg-white w-6 h-6 rounded-md" />
          )}
        </div>
      </div>

      {/* ========customers list========== */}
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
              (customer: ICustomer) => {
                if (!customer.id) return null;
                const isSelected = selectedCustomers.some(
                  (c) => c.id === customer.id
                );
                return (
                  <div
                    key={customer.id}
                    className={`flex items-center justify-between mt-4 px-4 mx-2 rounded-lg cursor-pointer ${
                      isSelected
                        ? "border-2 border-[#AA00FF] px-2 pb-3 pt-2"
                        : ""
                    }`}
                    onClick={() =>
                      handleCustomerClick(
                        customer.id!,
                        customer.name,
                        customer.phone_number
                      )
                    }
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
                    {isSelected ? (
                      <img src={tick} alt="selected" />
                    ) : (
                      <img src={emptyTick} alt="not selected" />
                    )}
                  </div>
                );
              }
            )}
          </div>
        )}

        <div className="w-full absolute left-0 right-0 items-center justify-center mx-auto z-10 bottom-0 bg-gradient-to-t from-white to-white/10 h-12" />
      </div>
    </div>
  );
};

export default CustomerCardSMS;
