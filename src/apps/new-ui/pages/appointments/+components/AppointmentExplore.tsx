import * as Tabs from "@radix-ui/react-tabs";
import { useEffect, useRef, useState } from "react";
import { cn } from "../../../../../utils/cn";
import nobatIcon from "../../../assets/nobatIcon.svg";
import profilePhoto from "../../../assets/profilePhoto.svg";
import editIconBlue from "../../../assets/EditCTABlue.svg";
import editIconPurple from "../../../assets/EditCTA.svg";
import tomorrow from "../../../assets/tomorrow.svg";
import today from "../../../assets/today.svg";
import { useGetAllAppointments } from "@/apps/new-ui/services/Appointment";
import jalaali from "jalaali-js";
import CustomerDetail from "@/apps/new-ui/components/AppointmentComponents/CustomerDetail";

const AppointmentExplore = () => {
  const {
    data: appointmentsData,
    isLoading,
    isError,
  } = useGetAllAppointments();
  const [activeTab, setActiveTab] = useState("today");
  const [isOpen, setIsOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(
    null
  );

  // Get Jalali dates for today and tomorrow
  const getJalaliDate = (addDays = 0) => {
    const gDate = new Date();
    gDate.setDate(gDate.getDate() + addDays);
    const jDate = jalaali.toJalaali(gDate);
    const month = String(jDate.jm).padStart(2, "0");
    const day = String(jDate.jd).padStart(2, "0");
    return `1404-${month}-${day}`;
  };

  const todayJalali = getJalaliDate(0);
  const tomorrowJalali = getJalaliDate(1);

  // Filter appointments by date
  const todayAppointments = appointmentsData?.appointments?.filter(
    (appointment) => appointment.date === todayJalali
  );

  const tomorrowAppointments = appointmentsData?.appointments?.filter(
    (appointment) => appointment.date === tomorrowJalali
  );

  const tabData = [
    {
      key: "tomorrow",
      label: "فردا",
      color: "#EEF9FF",
      textColor: "#0693E3",
      content: tomorrowAppointments || [],
    },
    {
      key: "today",
      label: "امروز",
      color: "#F7EEFF",
      textColor: "#AA00FF",
      content: todayAppointments || [],
    },
  ];

  useEffect(() => {
    const current = refs.current[activeTab];
    if (current) {
      setIndicatorStyle({
        left: current.offsetLeft,
        width: current.offsetWidth,
      });
    }
  }, [activeTab]);

  // const activeTabData = tabData.find((t) => t.key === activeTab);

  if (isLoading) {
    return <div>در حال بارگذاری...</div>;
  }

  if (isError) {
    return <div>خطا در دریافت اطلاعات نوبت‌ها</div>;
  }

  return (
    <div className="w-full min-h-[200px] flex flex-col items-center justify-start pt-2">
      <Tabs.Root
        dir="rtl"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full max-w-2xl flex flex-col items-center justify-between mt-4 px-2 rounded-xl"
      >
        <div className="relative flex flex-row items-start justify-between flex-1 w-full">
          <div className="absolute top-1 right-0 sm:right-12 flex items-center justify-center">
            <img src={nobatIcon} alt="nobat icon" className="w-8 h-8" />
            <p className="text-lg font-bold text-purple-900">نوبت‌ها</p>
          </div>

          <div className="absolute top-0 left-0">
            <Tabs.List className="relative flex items-center justify-center p-1 rounded-full overflow-hidden">
              <div
                className="absolute top-1 w-[110px] bottom-1 rounded-full z-10 bg-white transition-all duration-300 ease-in-out"
                style={{
                  left: indicatorStyle.left,
                }}
              />
              <div className="w-full">
                {tabData.map((tab) => (
                  <Tabs.Trigger
                    key={tab.key}
                    value={tab.key}
                    ref={(el) => (refs.current[tab.key] = el)}
                    className={cn(
                      "relative items-start justify-start z-10 px-8 pl-10 py-2 text-sm font-semibold transition-colors duration-200 rounded-full",
                      activeTab === tab.key
                        ? "text-purple-900"
                        : "text-purple-500"
                    )}
                  >
                    {tab.label}
                  </Tabs.Trigger>
                ))}
              </div>
            </Tabs.List>
          </div>

          <div className="w-full absolute top-12 rounded-xl text-center min-h-[60px]">
            {tabData.map((tab) => (
              <Tabs.Content
                key={tab.key}
                value={tab.key}
                className="relative transition-opacity duration-300 px-3 pt-2 text-[#000000E5] text-sm rounded-xl min-h-[150px] max-h-[150px]"
                style={{
                  backgroundColor: tab.color,
                }}
              >
                {tab.key === "today" ? (
                  <img
                    src={today}
                    alt=""
                    className="absolute left-0 -top-[49px] -z-10"
                  />
                ) : (
                  <img
                    src={tomorrow}
                    alt=""
                    className="absolute left-[62px] -top-[49px] -z-10"
                  />
                )}

                <div className="max-h-[135px] z-10 overflow-y-auto">
                  {tab.content && tab.content.length > 0 ? (
                    <div className="z-10">
                      {tab.content.map((appointment) => (
                        <div
                          key={appointment.id}
                          className="flex gap-1 mb-2 font-semibold items-center justify-between text-[12px]"
                        >
                          <img
                            src={profilePhoto}
                            className="w-6 h-6 z-10"
                            alt="profile"
                          />
                          <p
                            className={`z-10 ${
                              appointment.Done === true
                                ? "text-[#00000066] line-through"
                                : "text-[#000000E5 ] "
                            }`}
                          >
                            {appointment.name}
                          </p>
                          <p
                            className={`z-10 ${
                              appointment.Done === true
                                ? "text-[#A780C3] line-through"
                                : "text-[#AA00FF] "
                            }`}
                          >
                            {appointment.phone_number}
                          </p>
                          <p
                            className={`z-10 ${
                              appointment.Done === true
                                ? "text-[#00000066] line-through"
                                : "text-[#000000E5 ] "
                            }`}
                          >
                            {appointment.service}
                          </p>
                          <p
                            className={`z-10 ${
                              appointment.Done === true
                                ? "text-[#00000066] line-through"
                                : "text-[#000000E5 ] "
                            }`}
                          >
                            {appointment.time}
                          </p>
                          {tab.key === "today" && !appointment.Done ? (
                            <img
                              onClick={() => {
                                if (appointment.id !== undefined) {
                                  setSelectedCustomerId(Number(appointment.id));
                                  setIsOpen(true);
                                }
                              }}
                              src={editIconPurple}
                              alt="edit icon"
                              className="w-6 h-6 hover:cursor-pointer z-10"
                            />
                          ) : (
                            !appointment.Done && (
                              <img
                                onClick={() => {
                                  if (appointment.id !== undefined) {
                                    setSelectedCustomerId(
                                      Number(appointment.id)
                                    );
                                    setIsOpen(true);
                                  }
                                }}
                                src={editIconBlue}
                                alt="edit icon"
                                className="w-6 h-6 hover:cursor-pointer"
                              />
                            )
                          )}
                          {appointment.Done && <div className="w-6 h-6" />}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-sm font-semibold pt-10">
                      نوبتی وجود ندارد
                    </div>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white to-white/10 w-full h-10" />
              </Tabs.Content>
            ))}

            {isOpen && selectedCustomerId !== null && (
              <div className="fixed z-[100] inset-0 bg-black/20 ">
                <div className="w-full max-w-2xl bg-white relative items-center justify-center mx-auto pb-36 my-10 h-[90%] overflow-y-auto">
                  <CustomerDetail
                    id={selectedCustomerId}
                    onclick={() => setIsOpen(false)}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </Tabs.Root>
    </div>
  );
};

export default AppointmentExplore;
