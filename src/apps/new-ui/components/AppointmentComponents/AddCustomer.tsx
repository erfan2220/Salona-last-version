import React, { useState, useRef, useEffect } from "react";
import addPhoto from "../../assets/appointment/addCustomerPhoto.svg";
import addCustomer from "../../assets/appointment/Union.svg";
import VIP from "../../assets/appointment/status3.svg";
import general from "../../assets/appointment/status1.svg";
import family from "../../assets/appointment/status2.svg";
import deleteIcon from "../../assets/appointment/delete.svg";
import ToggleButton from "./ToggleButton";
import SimpleDatePicker from "../MobilePicker/MobileScrollDatePicker";
import {
  useAddSingleCustomer,
  useCompleteCustomerInfo,
} from "../../services/Customer";
import Swal from "sweetalert2";
import AddStatus from "../../pages/AddStatus/AddStatus";

interface AddCustomerProps {
  onclick: () => void;
}

interface Contact {
  name?: string[];
  tel?: string[];
}

interface ContactsManager {
  select(props: string[], opts?: { multiple?: boolean }): Promise<Contact[]>;
}

const AddCustomer: React.FC<AddCustomerProps> = ({ onclick }) => {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [statusTitle, setStatusTitle] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [sendAskPhotoSMS, setSendAskPhotoSMS] = useState(false);
  const [isSelectPhotoOpen, setIsSelectPhotoOpen] = useState(false);
  const [profilePicture, setProfilePicture] = useState<string>(addPhoto);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isAddStatusOpen, setIsAddStatusOpen] = useState(false);

  const btnEnable = name !== "" && phoneNumber !== "" && birthDate !== "";

  const addCustomerMutation = useAddSingleCustomer();

  const statusList = [
    { id: 1, title: "VIP", icon: general },
    { id: 2, title: "عمومی", icon: family },
    { id: 3, title: "آشنایان", icon: VIP },
  ];

  const handleChangePhoto = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfilePicture(url);
    }
  };

  const handleDeletePhoto = () => {
    setProfilePicture(addPhoto);
  };

  const completeCustomerMutation = useCompleteCustomerInfo();

  const handleSaveCustomer = async () => {
    if (!btnEnable) return;

    const newCustomer = {
      name,
      phone_number: phoneNumber,
      customer_type: statusTitle || "عمومی",
      description: sendAskPhotoSMS ? "VIP" : "",
      profile_picture: profilePicture,
    };

    try {
      // =========create new customer=========
      const response = await addCustomerMutation.mutateAsync(newCustomer);
      const newCustomerId = response?.data?.customer?.id;

      //  =============update birth date from useCompleteCustomerInfo==========
      if (newCustomerId && birthDate) {
        await completeCustomerMutation.mutateAsync({
          customerId: newCustomerId,
          date_of_birth: birthDate,
          description: newCustomer.description,
        });
        console.log("✅ تاریخ تولد ثبت شد");
      }

      onclick();
    } catch (err) {
      console.error("خطا در ذخیره مشتری:", err);
    }
  };

  useEffect(() => {
    return () => {
      localStorage.removeItem("birthDate");
    };
  }, []);

  const handlePickContact = async () => {
    try {
      const navigatorWithContacts = navigator as typeof navigator & {
        contacts?: ContactsManager;
      };

      if (navigatorWithContacts.contacts) {
        const props = ["name", "tel"];
        const opts = { multiple: false };
        const contacts = await navigatorWithContacts.contacts.select(
          props,
          opts
        );

        if (contacts.length > 0) {
          const contact = contacts[0];

          setName(contact.name?.[0] || "");
          setPhoneNumber(contact.tel?.[0] || "");
        }
      } else {
        Swal.fire({
          icon: "error",
          title: "خطا",
          text: "این مرورگر از انتخاب مخاطب پشتیبانی نمی‌کند.",
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="flex flex-col items-center justify-center">
        <p className="text-[#76558F] text-base text-center mt-4">
          افزودن مشتری جدید
        </p>

        {/* =======profile pic========= */}
        <div
          onClick={() => setIsSelectPhotoOpen(true)}
          className="mt-4 w-24 h-24 rounded-full cursor-pointer"
        >
          <img
            src={profilePicture}
            alt="add"
            className="z-20 w-full h-full rounded-full object-cover"
          />
        </div>

        {/* =================== */}
        <div
          onClick={handlePickContact}
          className="flex mt-4 items-center justify-center gap-2 border-2 w-[204px] border-[#A780C3] rounded-full py-2"
        >
          <img src={addCustomer} alt="add customer" />
          <p className="text-center text-[#000000E5] text-sm">
            افزودن مشتری از مخاطبین
          </p>
        </div>

        {/* ==========name=========== */}
        <div className="w-full mt-8">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            className="w-full rounded-full border-2 border-gray-300 py-2 px-2 text-sm"
            placeholder="نام و نام خانوادگی"
          />
        </div>

        {/* =================phone number=========== */}
        <div className="w-full mt-6">
          <input
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            type="text"
            className="w-full rounded-full border-2 border-gray-300 py-2 px-2 text-sm"
            placeholder="شماره موبایل"
          />
        </div>
      </div>

      {/* =============status============== */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-[#76558F] text-base">دسته‌بندی</p>
        <div
          onClick={() => setIsAddStatusOpen(true)}
          className="flex items-center justify-center gap-2 border-2 w-[90px] border-[#A780C3] rounded-full py-2 cursor-pointer"
        >
          <img src={addCustomer} alt="add customer" />
          <p className="text-center text-[#000000E5] text-sm">افزودن</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {statusList.map((status) => (
          <div
            key={status.id}
            className={`w-24 h-[100px] flex flex-col gap-1.5 items-center justify-center border-2 rounded-[8px] cursor-pointer ${
              statusTitle === status.title
                ? "border-[#AA00FF66] bg-[#F7EEFF] shadow-sm"
                : "border-[#F7EEFF]"
            } shadow-sm`}
            onClick={() => setStatusTitle(status.title)}
          >
            <img src={status.icon} alt="status" className="w-10 h-10" />
            <p className="text-[#76558F] text-base">{status.title}</p>
          </div>
        ))}
      </div>

      {/* ===========birth date=========== */}
      <div className="w-full mx-auto mt-8">
        <SimpleDatePicker
          value={birthDate}
          onChange={(newDate) => setBirthDate(newDate)}
        />
      </div>

      {/* ==========send sms============ */}
      <div className="mt-9">
        <ToggleButton
          booleanState={sendAskPhotoSMS}
          onclick={() => setSendAskPhotoSMS(!sendAskPhotoSMS)}
          label="ارسال پیامک درخواست تصویر کاربری از مشتری"
        />
      </div>

      {/* ============buttons=========== */}
      <div className="mt-16 w-full flex gap-4 items-center justify-center">
        <button
          onClick={onclick}
          className="w-1/4 h-12 text-center text-[#C73A3A] border-2 border-[#C73A3A] bg-white rounded-full text-base font-semibold"
        >
          انصراف
        </button>
        <button
          disabled={!btnEnable}
          onClick={handleSaveCustomer}
          className={`w-3/4 h-12 text-center text-white rounded-full text-base font-semibold ${
            btnEnable
              ? "bg-gradient-to-t from-[#AA00FF] to-[#D37AFF]"
              : "bg-gradient-to-t from-[#E7B7FF] to-[#F5E1FF]"
          }`}
        >
          ذخیره
        </button>
      </div>

      {/* ==========select pic============= */}
      {isSelectPhotoOpen && (
        <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
          <div className="relative bg-white w-[95%] max-w-lg max-h-[600px] rounded-2xl p-4">
            <div
              onClick={() => setIsSelectPhotoOpen(false)}
              className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2"
            >
              X
            </div>

            <div className="mt-4 flex flex-col items-center justify-center">
              <p className="text-base text-[#76558F]">مدیریت تصویر مشتری</p>
              <img
                src={profilePicture}
                alt="customer photo"
                className="w-56 h-56 rounded-full mt-4 object-cover"
              />

              <div className="w-full flex gap-4 mt-8">
                <button
                  onClick={handleDeletePhoto}
                  className="w-full h-12 flex items-center gap-2 justify-center border-2 border-[#C73A3A] bg-white rounded-full"
                >
                  <img src={deleteIcon} alt="deleteIcon" />
                  <p className="text-[#C73A3A] text-base font-semibold">حذف</p>
                </button>

                <button
                  onClick={handleChangePhoto}
                  className="w-full h-12 flex items-center gap-2 justify-center rounded-full bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white font-semibold text-center"
                >
                  تغییر تصویر
                </button>

                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>

              <button
                onClick={() => setIsSelectPhotoOpen(false)}
                className="w-full h-12 mt-4 flex items-center gap-2 justify-center border-2 border-[#A780C3] rounded-full bg-white text-[#A780C3] font-semibold text-center"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddStatusOpen && (
        <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
          <div className="relative bg-white w-[95%] max-w-lg max-h-[600px] rounded-2xl p-4 overflow-y-scroll">
            <div
              onClick={() => setIsAddStatusOpen(false)}
              className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
            >
              X
            </div>
            <AddStatus onclick={() => setIsAddStatusOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default AddCustomer;
