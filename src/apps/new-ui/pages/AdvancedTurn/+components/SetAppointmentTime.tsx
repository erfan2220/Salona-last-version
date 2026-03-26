// import { useMemo, useState, useEffect } from "react";
import { useState, useEffect } from "react";
// import { Calendar } from "../../../../../components/ui/"; // Your custom calendar component
// import { useGetAllAppointments } from "@/apps/new-ui/services/Appointment";
import AppointmentTime from "@/apps/new-ui/components/AppointmentComponents/AppointmentTime";
import Buttons from "../../../components/AppointmentComponents/Buttons";

// Persian calendar setup
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import type DateObject from "react-date-object";
import { Calendar } from "react-multi-date-picker";

const SetAppointmentTime = ({ onNext }: { onNext?: () => void }) => {
  // const { data: appointmentsData } = useGetAllAppointments();
  // const appointmentDate = localStorage.getItem("appointmentDate");
  // const appointmentWeekday = localStorage.getItem("appointmentWeekday");

  const [singleDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState<string>(
    () => localStorage.getItem("appointmentTime") || ""
  );
  const [btnTrigger, setBtnTrigger] = useState(true);
  // const [isOpen, setIsOpen] = useState(false);

  // Check localStorage for saved data
  useEffect(() => {
    const checkLocalStorage = () => {
      const hasName = localStorage.getItem("selectedName")?.trim() !== "";
      const hasCost = localStorage.getItem("serviceCost")?.trim() !== "";
      const hasTitle = localStorage.getItem("serviceTitle")?.trim() !== "";
      const hasDate = localStorage.getItem("appointmentDate")?.trim() !== "";
      const hasTime = localStorage.getItem("appointmentTime")?.trim() !== "";

      setBtnTrigger(!(hasName && hasCost && hasTitle && hasTime && hasDate));
    };

    checkLocalStorage();
    const intervalId = setInterval(checkLocalStorage, 500);
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  // Calculate badge counts for specific dates (e.g., Fridays off, 5th/12th have counts)
  // const counts = useMemo(() => {
  //   const m = new Map();
  //   const base = new Date(singleDate.getFullYear(), singleDate.getMonth(), 1);
  //   const daysInMonth =
  //     32 - new Date(base.getFullYear(), base.getMonth(), 32).getDate();
  //   for (let d = 1; d <= daysInMonth; d++) {
  //     const key = new Date(
  //       base.getFullYear(),
  //       base.getMonth(),
  //       d
  //     ).toDateString();
  //     m.set(key, d === 5 ? 3 : d === 12 ? 1 : 0); // 0 hides badge
  //   }
  //   return m;
  // }, [singleDate]);

  // const getBadge = (date: Date) => counts.get(date.toDateString()) ?? 0;
  // const isOffDay = (date: Date) => date.getDay() === 5; // Friday

  // Handle date change and update localStorage
  const handleDateChange = (date: DateObject | null) => {
    if (date) {
      const formattedDate = date.format("YYYY-MM-DD");
      setSelectedTime(formattedDate);
      localStorage.setItem("appointmentDate", formattedDate);

      const gDate = new Date(date.toDate());
      const weekdays = [
        "یکشنبه",
        "دوشنبه",
        "سه‌شنبه",
        "چهارشنبه",
        "پنجشنبه",
        "جمعه",
        "شنبه",
      ];
      const weekdayName = weekdays[gDate.getDay()];
      localStorage.setItem("appointmentWeekday", weekdayName);
    }
  };

  const handleClick = () => {
    console.log("ارسال اطلاعات...");
    if (onNext) {
      onNext();
    }
  };

  console.log(selectedTime);

  // Filter and calculate available time slots based on existing appointments
  // const filteredAppointments =
  //     appointmentsData?.appointments?.filter(
  //         (appointment) => appointment.date === appointmentDate
  //     ) || [];

  // let firstEmptyTime = null;
  // let secondEmptyTime = null;

  // if (filteredAppointments?.length) {
  //   const appointmentsWithTime = filteredAppointments.filter((app) => app.time);

  //   if (appointmentsWithTime.length) {
  //     const latestAppointment = appointmentsWithTime.reduce((latest, current) =>
  //         current.time! > latest.time! ? current : latest
  //     );

  //     const [hours, minutes] = latestAppointment.time!.split(":").map(Number);
  //     const nextHour1 = (hours + 1) % 24;
  //     const nextHour2 = (hours + 2) % 24;

  //     firstEmptyTime = `${nextHour1.toString().padStart(2, "0")}:${minutes
  //         .toString()
  //         .padStart(2, "0")}`;
  //     secondEmptyTime = `${nextHour2.toString().padStart(2, "0")}:${minutes
  //         .toString()
  //         .padStart(2, "0")}`;
  //   }
  // }

  return (
    <div className="mb-32">
      <div className="w-full">
        <div className="w-full flex items-center justify-center">
          {/* Persian Calendar */}
          {/* <Calendar
                calendar={persian}
                locale={persian_fa}
                value={singleDate}
                onChange={handleDateChange} // Ensure this is properly handled
                autoFocus
                isOffDay={isOffDay}
                getBadge={getBadge}
                numberOfMonths={1}
            /> */}

          <Calendar
            calendar={persian}
            locale={persian_fa}
            value={singleDate}
            onChange={handleDateChange} // Ensure this is properly handled
            autoFocus
            // isOffDay={isOffDay}
            // getBadge={getBadge}
            numberOfMonths={1}
          />
        </div>

        {/* Appointment Time Component */}
        <div>
          <AppointmentTime />
        </div>

        {/* Buttons */}
        <Buttons onclick={handleClick} disable={btnTrigger} completed={true} />
      </div>
    </div>
  );
};

export default SetAppointmentTime;
