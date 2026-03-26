import tick from "../../../assets/appointment/tick.svg";
import emptyTick from "../../../assets/appointment/emptyTick.svg";
import arrow from "../../../assets/appointment/whiteArrow.svg";
import customerIcon from "../../../assets/appointment/customerIcon.svg";
import { useState } from "react";
import {
  useGetAllAppointments,
  useUpsertAppointment,
} from "@/apps/new-ui/services/Appointment";
import { useNavigate } from "react-router-dom";
import jalaali from "jalaali-js";
import { Alert } from "@/components/ui/alert-dialog";
import { IAppointment } from "@/apps/appointment/utils/types";
import MobileTimePicker from "@/apps/new-ui/components/MobilePicker/MobileTimePicker";
import ServicesQuickAppointment from "@/apps/new-ui/components/AppointmentComponents/ServicesQuickAppointment";
import CustomerCard from "@/apps/new-ui/components/AppointmentComponents/CustomerCard";
import ServiceCost from "@/apps/new-ui/components/AppointmentComponents/ServiceCost";

const QuickAppointment = () => {
  const [customerTime, setCustomerTime] = useState<boolean>(true);
  const [isOverlayActive, setIsOverlayActive] = useState(false);
  const navigate = useNavigate();
  const { data: appointmentsData } = useGetAllAppointments();

  const [selectedFinalTime, setSelectedFinalTime] = useState<string>("");

  const selectedSlideTitle = localStorage.getItem("serviceTitle");
  const selectedName = localStorage.getItem("selectedName");
  const selectedPhoneNumber = localStorage.getItem("selectedPhoneNumber");
  const selectedCost = localStorage.getItem("serviceCost");

  const [selectDay, setSelectDay] = useState<number | null>(null);

  // Get solar date of today and next days
  const getJalaliDate = (addDays = 0) => {
    const gDate = new Date();
    gDate.setDate(gDate.getDate() + addDays);
    const jDate = jalaali.toJalaali(gDate);
    const month = String(jDate.jm).padStart(2, "0");
    const day = String(jDate.jd).padStart(2, "0");
    return `${jDate.jy}-${month}-${day}`;
  };

  const todayJalali = getJalaliDate(0);
  const tomorrowJalali = getJalaliDate(1);
  const dayAfterTomorrowJalali = getJalaliDate(2);

  // Filter by solar date
  const filteredAppointmentsByDay = appointmentsData?.appointments?.filter(
    (appointment) => {
      if (!selectDay) return true;
      if (selectDay === 1) return appointment.date === todayJalali;
      if (selectDay === 2) return appointment.date === tomorrowJalali;
      if (selectDay === 3) return appointment.date === dayAfterTomorrowJalali;
      return true;
    }
  );

  // ===============================
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // find first and second empty time
  let firstEmptyTime = null;
  let secondEmptyTime = null;

  if (filteredAppointmentsByDay?.length) {
    const appointmentsWithTime = filteredAppointmentsByDay.filter(
      (app) => app.time
    );

    if (appointmentsWithTime.length) {
      const latestAppointment = appointmentsWithTime.reduce((latest, current) =>
        current.time! > latest.time! ? current : latest
      );

      const [hours, minutes] = latestAppointment.time!.split(":").map(Number);
      const nextHour1 = (hours + 1) % 24;
      const nextHour2 = (hours + 2) % 24;

      firstEmptyTime = `${nextHour1.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}`;
      secondEmptyTime = `${nextHour2.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}`;
    }
  }

  const { mutate: upsertAppointment, isPending } = useUpsertAppointment();

  const handleSubmitAppointment = () => {
    if (!selectedName || !selectedPhoneNumber || !selectedSlideTitle) {
      Alert.fire({
        text: "لطفا نام مشتری، شماره تلفن و سرویس را انتخاب کنید",
        icon: "warning",
      });
      return;
    }

    const appointmentData: IAppointment = {
      name: selectedName,
      phone_number: selectedPhoneNumber,
      date: selectedDate,
      time: selectedFinalTime || "",
      description: selectedCost || "",
      service: selectedSlideTitle,
      Done: false,
      // default value
      send_reminder_sms: false,
      send_reminder_sms_pattern: null,
      repair_reminder_days: null,
      send_repair_sms: false,
      repair_sms_pattern: null,
      send_sms: false,
      pattern: null,
      sms_card_link: null,
      send_sms_after_edit: false,
      pattern_after_edit: null,
    };

    //   نوبت تکراری
    const findedApt = appointmentsData?.appointments?.find(
      (apt) => apt.date === selectedDate && apt.time === selectedTime
    );

    if (findedApt) {
      Alert.fire({
        text: `در تاریخ ${selectedDate?.replace(
          /-/g,
          "/"
        )}، ساعت ${selectedTime} نوبت وجود دارد. آیا می‌خواهید ادامه دهید؟`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "بله",
        cancelButtonText: "خیر",
      }).then((result) => {
        if (result.isConfirmed) {
          upsertAppointment(appointmentData);
        }
      });
    } else {
      upsertAppointment(appointmentData);
    }
  };

  // console.log(selectedTime);
  // console.log(selectedDate);
  // console.log(selectedSlideTitle);
  // console.log(selectedCost);
  // console.log(selectedName);
  // console.log(selectedPhoneNumber);
  // console.log(selectedFinalTime);

  return (
    <div className="mt-16 flex items-center justify-center mb-28">
      <div className="w-full max-w-2xl">
        {/* ====== */}
        <div className="fixed left-0 px-4 bg-white z-50 top-0 pt-16 right-0 max-w-2xl items-center justify-center mb-14 flex flex-col mx-auto ">
          <p className="text-[#AA00FF] text-xl mb-4 font-bold">نوبت سریع</p>
        </div>
        <div className="w-full mt-12 px-4">
          <ServicesQuickAppointment />
        </div>

        {/* ===== */}

        <div className="max-w-2xl">
          <CustomerCard />
        </div>
        {/* ====== */}
        <div className=" w-full mt-10">
          <ServiceCost />
        </div>

        {/* ===== */}

        <div
          className="flex gap-2 mt-8 items-center"
          onClick={() => {
            setCustomerTime(!customerTime);
            setIsOverlayActive(!isOverlayActive);
            setSelectedFinalTime("");
          }}
        >
          {!customerTime ? (
            <img src={tick} alt="selected" />
          ) : (
            <img src={emptyTick} alt="not selected" />
          )}

          <p className="text-[#00000099] text-base font-semibold">
            وقت حضور توسط مشتری تنظیم شود
          </p>
        </div>

        {/* ===== */}
        <div className="mt-12 border-y-2 border-[#0000001A] relative py-8">
          {isOverlayActive && (
            <div className="absolute inset-0 bg-[#e4e4e41a] z-10 rounded-lg"></div>
          )}

          <span className="bg-white -top-3.5 px-3 right-5 absolute">روز</span>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              className="w-20 h-20 text-base font-semibold text-center rounded-xl"
              onClick={() => setSelectDay(1)}
              style={{
                backgroundColor: selectDay === 1 ? "#F7EEFF" : "white",
                color: selectDay === 1 ? "#AA00FF" : "#2D0A48",
                padding: "6px 12px",
                border:
                  selectDay === 1 ? "2px solid #AA00FF66" : "2px solid #F7EEFF",
                borderRadius: "12px",
                cursor: "pointer",
              }}
            >
              امروز
            </button>
            <button
              className="w-20 h-20 text-base font-semibold text-center rounded-xl"
              onClick={() => {
                setSelectDay(2);
              }}
              style={{
                backgroundColor: selectDay === 2 ? "#F7EEFF" : "white",
                color: selectDay === 2 ? "#AA00FF" : "#2D0A48",
                padding: "6px 12px",
                border:
                  selectDay === 2 ? "2px solid #AA00FF66" : "2px solid #F7EEFF",
                borderRadius: "12px",
                cursor: "pointer",
              }}
            >
              فردا
            </button>
            <button
              className="w-20 h-20 text-base font-semibold text-center rounded-xl"
              onClick={() => setSelectDay(3)}
              style={{
                backgroundColor: selectDay === 3 ? "#F7EEFF" : "white",
                color: selectDay === 3 ? "#AA00FF" : "#2D0A48",
                padding: "6px 12px",
                border:
                  selectDay === 3 ? "2px solid #AA00FF66" : "2px solid #F7EEFF",
                borderRadius: "12px",
                cursor: "pointer",
              }}
            >
              پس‌فردا
            </button>
            {/* <button
              className="w-20 h-20 text-base font-semibold text-center rounded-xl"
              onClick={() => setSelectDay(null)}
              style={{
                backgroundColor: selectDay === null ? "#F7EEFF" : "white",
                color: selectDay === null ? "#AA00FF" : "#2D0A48",
                padding: "6px 12px",
                border:
                  selectDay === null
                    ? "2px solid #AA00FF66"
                    : "2px solid #F7EEFF",
                borderRadius: "12px",
                cursor: "pointer",
              }}
            >
              همه
            </button> */}
          </div>
        </div>

        {/* ====== */}

        <div className="mt-12 border-y-2 border-[#0000001A] relative py-8">
          {isOverlayActive && (
            <div className="absolute inset-0 bg-[#e4e4e41a] z-10 rounded-lg"></div>
          )}

          <span className="bg-white -top-3.5 px-3 right-5 absolute">ساعت</span>

          <div className="grid grid-cols-3 s:grid-cols-4 sm:grid-cols-5 items-center justify-center gap-2 xs:gap-3 relative">
            {filteredAppointmentsByDay
              ?.slice()
              .sort((a, b) => (a.time ?? "").localeCompare(b.time ?? ""))
              .map((appointment) => (
                <div
                  key={appointment.id}
                  className={`py-4 h-32 w-[95px] flex flex-col items-center justify-center gap-2 rounded-xl text-base font-bold text-center border-2 border-[#F7EEFF] bg-white text-[#2D0A48] ${
                    isOverlayActive ? "opacity-50" : ""
                  }`}
                >
                  <p className="text-[#2F3A3D] text-lg font-semibold">
                    {appointment.time}
                  </p>
                  <img
                    src={customerIcon}
                    alt="customer icon"
                    className="w-10 h-10"
                  />
                  <p className="text-[#76558F] text-sm">{appointment.name}</p>
                </div>
              ))}

            {firstEmptyTime && (
              <div
                onClick={() => {
                  setSelectedFinalTime(firstEmptyTime);
                  setSelectedTime(firstEmptyTime);
                  if (selectDay === 1) setSelectedDate(todayJalali);
                  if (selectDay === 2) setSelectedDate(tomorrowJalali);
                  if (selectDay === 3) setSelectedDate(dayAfterTomorrowJalali);
                }}
                className={`py-4 h-32 w-[95px] rounded-xl border-2 shadow-md bg-white text-xl font-semibold flex flex-col items-center justify-center cursor-pointer
          ${
            selectedTime === firstEmptyTime
              ? "text-[#AA00FF] border-[#AA00FF66]"
              : "text-[#2D0A48] border-[#F7EEFF]"
          }`}
              >
                <p>{firstEmptyTime}</p>
                <p className="text-sm">اولین نوبت خالی</p>
              </div>
            )}

            {secondEmptyTime && (
              <div
                onClick={() => {
                  setSelectedFinalTime(secondEmptyTime);
                  setSelectedTime(secondEmptyTime);
                  if (selectDay === 1) setSelectedDate(todayJalali);
                  if (selectDay === 2) setSelectedDate(tomorrowJalali);
                  if (selectDay === 3) setSelectedDate(dayAfterTomorrowJalali);
                }}
                className={`py-4 h-32 w-[95px] rounded-xl border-2 shadow-md bg-white text-xl font-semibold flex flex-col items-center justify-center cursor-pointer
          ${
            selectedTime !== firstEmptyTime
              ? "text-[#AA00FF] border-[#AA00FF66]"
              : "text-[#2D0A48] border-[#F7EEFF]"
          }`}
              >
                <p>{secondEmptyTime}</p>
                <p className="text-sm">نوبت بعدی</p>
              </div>
            )}

            <div className="w-[95px]">
              <MobileTimePicker
              value={selectedFinalTime}
              onChange={(newTime) => {
                if (newTime) {
                  setSelectedFinalTime(newTime);
                  setSelectedTime(newTime);
                  if (selectDay === 1) setSelectedDate(todayJalali);
                  if (selectDay === 2) setSelectedDate(tomorrowJalali);
                  if (selectDay === 3) setSelectedDate(dayAfterTomorrowJalali);
                }
              }}
            />
            </div>
          </div>
        </div>

        {/* ====== */}

        <div className="fixed z-30 max-w-2xl right-0 left-0 bottom-8 px-4 items-center justify-center mx-auto w-full flex gap-4">
          <button
            onClick={() => navigate("/explore")}
            className="text-[#C73A3A] bg-white text-xl font-semibold border-2 border-[#C73A3A] w-1/3 py-2 rounded-full"
          >
            انصراف
          </button>

          <button
            onClick={handleSubmitAppointment}
            disabled={isPending}
            className=" w-2/3 py-2 bg-gradient-to-t border-2 border-[#AA00FF] from-[#AA00FF] to-[#E6B4FF] rounded-full text-white text-lg font-semibold"
          >
            <div className="flex gap-1 items-center justify-center">
              {isPending ? "در حال ثبت..." : "ارسال"}
              <img src={arrow} alt="arrow" className=" w-5 h-5 " />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickAppointment;
