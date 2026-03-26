import { UseFormReturn } from "react-hook-form";
import {  ILoyaltyCardDTO } from "@/apps/appointment/utils/types";
import { Textarea } from "@/components/ui/textarea";
import IncreaseDecreaseNumber from "@/components/ui/increase-decrease-number";
import { CircleHelpIcon } from "lucide-react";
import { useGetAllCustomers } from "@/apps/new-ui/services/Customer";
import status from "../../../../assets/appointment/status.svg";
import { X } from "lucide-react";
import GetAllCustomer from "../+components/GetAllCustomer";
import { useState } from "react";

type Props = {
  useFormValues: UseFormReturn<ILoyaltyCardDTO, unknown, undefined>;
  selectedCustomerName: string;
  selectedCustomerPhone: string;
  selectedCustomerID: number;
  setSelectedCustomerName: React.Dispatch<React.SetStateAction<string>>;
  setSelectedCustomerPhone: React.Dispatch<React.SetStateAction<string>>;
  setSelectedCustomerID: React.Dispatch<React.SetStateAction<number>>;
};

const Step2Fields = ({
  useFormValues,
  selectedCustomerName,
  setSelectedCustomerName,
  selectedCustomerPhone,
  setSelectedCustomerPhone,
  selectedCustomerID,
  setSelectedCustomerID,
}: Props) => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormValues;

  const { data: customersData } = useGetAllCustomers();
  const [isOpen, setIsOpen] = useState(false);

  // تابع برای انتخاب مشتری از مودال
  // در Step2Fields
  // const handleCustomerSelect = (
  //   customerId: number,
  //   customerName: string,
  //   customerPhone: string
  // ) => {
  //   setValue("customer_id", customerId); // اکنون با نوع number سازگار است
  //   setSelectedCustomerName(customerName);
  //   setSelectedCustomerPhone(customerPhone);
  //   setSelectedCustomerID(customerId);
  //   setIsOpen(false);
  // };

  // تابع برای پاک کردن مشتری انتخاب شده
  // در Step2Fields
  const handleClearCustomer = () => {
    setValue("customer_id", 0); // تغییر از "" به 0
    setSelectedCustomerName("");
    setSelectedCustomerPhone("");
    setSelectedCustomerID(0);
  };

  const selectedCustomer = customersData?.customers?.find(
    (customer) => selectedCustomerID === customer.id
  );

  return (
    <div className="max-w-3xl mx-auto w-full gap-6 mb-4">
      <div className="w-full max-w-3xl flex items-center gap-8 border-b-2 pb-8">
        {selectedCustomerName ? (
          <div className="flex-1 max-w-3xl flex px-4 py-1 items-center justify-between gap-2 rounded-xl shadow-md border-2 border-[#AA00FF66] bg-gradient-to-b from-[#F7EEFF] to-white">
            {/* =====name - phone - photo============== */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <img
                  src={
                    selectedCustomer?.profile_picture &&
                    `${import.meta.env.VITE_APP_API_URL}/${
                      selectedCustomer.profile_picture
                    }`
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
              <div className="flex flex-col p-3 text-center text-sm ">
                <p className="text-[#2D0A48] text-base font-semibold">
                  {selectedCustomerName}
                </p>
                <p className="text-sm text-[#76558F]">
                  {selectedCustomerPhone}
                </p>
              </div>
            </div>
            {/* ================== */}
            <button onClick={handleClearCustomer} type="button" className="p-1">
              <X color="#AA00FF" size={20} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsOpen(true)}
            type="button"
            className="w-full rounded-full text-white font-semibold bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] py-4 "
          >
            انتخاب مشتری
          </button>
        )}
      </div>

      {isOpen && (
        <GetAllCustomer
          setSelectedCustomerID={(id) => {
            setSelectedCustomerID(id);
            setValue("customer_id", id); 
          }}
          setSelectedCustomerName={(name) => setSelectedCustomerName(name)}
          setSelectedCustomerPhone={(phone) => setSelectedCustomerPhone(phone)}
          onclick={() => setIsOpen(false)}
        />
      )}

      <div className="border-t-2 border-b-2 border-[#0000001A] w-full relative">
        <p className="absolute top-1/2 right-0 transform -translate-x-2 -translate-y-1/2 bg-white px-2">
          جلسات
        </p>
      </div>

      <IncreaseDecreaseNumber
        label="پیش‌بینی تعداد حضور‌"
        value={watch("predicted_number_of_visits")}
        min={watch("primary_number_of_visits") + 1}
        max={10}
        onChange={(newValue: number) =>
          setValue("predicted_number_of_visits", newValue)
        }
      />
      <IncreaseDecreaseNumber
        label="هدیه اولیه"
        value={watch("primary_number_of_visits")}
        min={0}
        max={watch("predicted_number_of_visits") - 1}
        onChange={(newValue: number) =>
          setValue("primary_number_of_visits", newValue)
        }
      />
      <div className="col-span-full w-full -mt-2 md:text-center">
        <p className="text-sm flex-1">
          <CircleHelpIcon className="size-5 text-gray-500 inline me-1" />
          هدیه اولیه می‌بایست کمتر از پیش‌بینی تعداد حضور باشد.
        </p>
      </div>
      <Textarea
        label="جایزه"
        tooltip="در این بخش، هدیه یا تخفیفی که کاربر پس از تکمیل کارت وفاداری دریافت می‌کند نوشته خواهد شد."
        placeholder="(مثال: یک جلسه اصلاح رایگان)"
        required
        className="col-span-2 mb-4"
        {...register("description_of_discount", {
          required: true,
          maxLength: {
            value: 150,
            message: "حداکثر تعداد کاراکتر مجاز 150 حرف میباشد",
          },
        })}
        rows={6}
        error={errors.description_of_discount}
      />
      <Textarea
        label="توضیحات اضافی (اختیاری)"
        tooltip="این بخش مربوط به شما و صرفا برای توضیحات اضافی می‌باشد و کاربر آن را نخواهد دید."
        placeholder="(مثال: تخفیف‌ها فقط تا آخر فصل بهار هستند.)"
        className="col-span-2"
        {...register("extera_description", {
          maxLength: {
            value: 150,
            message: "حداکثر تعداد کاراکتر مجاز 150 حرف میباشد",
          },
        })}
        rows={6}
        error={errors.extera_description}
      />
    </div>
  );
};

export default Step2Fields;
