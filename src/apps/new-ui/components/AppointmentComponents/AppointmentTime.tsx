import { useGetAllAppointments } from "@/apps/new-ui/services/Appointment";
import profilePhoto from "../../assets/appointment/avatar.svg";

import { useState } from "react";
import MobileTimePicker from "../MobilePicker/MobileTimePicker";
import CustomerDetail from "./CustomerDetail";

const AppointmentTime = () => {
  const { data: appointmentsData } = useGetAllAppointments();
  const appointmentDate = localStorage.getItem("appointmentDate");
  const appointmentWeekday = localStorage.getItem("appointmentWeekday");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string>(
    () => localStorage.getItem("appointmentTime") || ""
  );

  localStorage.setItem("appointmentTime", selectedTime.toString());

  // Persian numbers are stored in localStorage
  // English numbers are stored in the database
  // Convert Persian numbers to English before comparison
  const toEnglishNumbers = (str: string) => {
    const persianNumbers = "۰۱۲۳۴۵۶۷۸۹";
    return str.replace(/[۰-۹]/g, (w) => persianNumbers.indexOf(w).toString());
  };

  const filteredAppointments =
    appointmentsData?.appointments?.filter(
      (appointment) =>
        appointment.date === toEnglishNumbers(appointmentDate || "")
    ) || [];

  // ========
  let firstEmptyTime = null;
  let secondEmptyTime = null;

  if (filteredAppointments?.length) {
    const appointmentsWithTime = filteredAppointments.filter((app) => app.time);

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

  return (
    <div className="mt-16 flex items-center justify-center mb-28 px-4">
      <div className="w-full max-w-2xl">
        {/* ============= */}
        <div className="bg-[#FCF7FF] w-full py-4 flex items-center justify-between mb-4">
          <p>{localStorage.getItem("appointmentTime")}</p>
          <div className="flex gap-1">
            <p>{appointmentWeekday}</p>
            <p>-</p>
            <p>{appointmentDate}</p>
          </div>
        </div>
        {/* ================ */}

        <div className=" grid grid-cols-3 s:grid-cols-4 sm:grid-cols-5 items-center justify-center gap-4">
          {/* ====== */}
          
          {filteredAppointments
            ?.slice()
            .sort((a, b) => (a.time ?? "").localeCompare(b.time ?? ""))
            .map((appointment, index) => (
              <div
                key={index}
                onClick={() => {
                  setIsOpen(true);
                  localStorage.setItem(
                    "customerClickedID",
                    String(appointment.id)
                  );
                  localStorage.setItem("customerClickedName", appointment.name);
                  localStorage.setItem(
                    "customerClickedPhoneNumber",
                    appointment.phone_number
                  );
                }}
                className="text-[#76558F] hover:cursor-pointer w-full py-4 flex text-center flex-col gap-3 items-center justify-center border-2 border-[#F7EEFF] rounded-xl"
              >
                <p className="w-full bg-[#FCF7FF] font-semibold">
                  {appointment.time}
                </p>
                <img
                  src={profilePhoto}
                  alt="profile photo"
                  className="w-10 h-10"
                />
                <p className="text-sm">{appointment.name}</p>
              </div>
            ))}

          {isOpen && (
            <div className="fixed z-[100] inset-0 bg-black/20 ">
              <div className="w-full max-w-2xl bg-white relative items-center justify-center mx-auto pb-36 my-10 h-[90%] overflow-y-auto">
                <CustomerDetail
                  id={Number(localStorage.getItem("customerClickedID"))}
                  onclick={() => setIsOpen(false)}
                />
              </div>
            </div>
          )}

          {/* ===== */}
          {firstEmptyTime && (
            <div
              onClick={() => {
                setSelectedTime(firstEmptyTime);
              }}
              className={`py-4 h-32 rounded-xl border-2 shadow-md bg-white text-xl font-semibold flex flex-col items-center justify-center cursor-pointer
          ${
            selectedTime === firstEmptyTime
              ? "text-[#AA00FF] border-[#AA00FF66]"
              : "text-[#2D0A48] border-[#F7EEFF]"
          }`}
            >
              <p>{firstEmptyTime}</p>
              <p className="text-sm text-center">اولین نوبت خالی</p>
            </div>
          )}

          {secondEmptyTime && (
            <div
              onClick={() => {
                setSelectedTime(secondEmptyTime);
              }}
              className={`py-4 h-32 rounded-xl border-2 shadow-md bg-white text-xl font-semibold flex flex-col items-center justify-center cursor-pointer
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

          <MobileTimePicker
            value={selectedTime}
            onChange={(newTime) => {
              if (newTime) {
                setSelectedTime(newTime);
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default AppointmentTime;
