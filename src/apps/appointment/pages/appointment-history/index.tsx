import { useMemo, useState } from 'react';
import { useGetAppointmentHistory } from '@appointment/services/Appointments';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Calendar1Icon,
  CalendarArrowUpIcon,
  CalendarCheckIcon,
  CalendarHeartIcon,
  FilePenIcon,
} from 'lucide-react';
import { AppointmentHistoryKeyType } from '@appointment/utils/types';
import AppointmentHistoryStatisticCard from './+component/AppointmentHistoryStatisticCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/utils/cn';
import cardTimeBg from '@appointment/assets/images/card-time-bg.png';
import repairVector from '@appointment/assets/images/repair-vector.svg';

const AppointmentHistory = () => {
  const [selectedDay, setSelectedDay] =
    useState<AppointmentHistoryKeyType | null>(null);
  // ============================================
  // ================ READ ======================
  // ============================================
  const { data, isLoading, isError, error, refetch } =
    useGetAppointmentHistory();
  // ============================================
  const { appointments, reservedAppointments, repairReminders } =
    useMemo(() => {
      if (!data || !selectedDay) return {};
      return {
        appointments: data.appointments[selectedDay],
        reservedAppointments: data.reserved_appointments[selectedDay],
        repairReminders: data.repair_reminders[selectedDay],
      };
    }, [data, selectedDay]);

  return (
    <div className="min-h-screen">
      <div className="relative flex flex-col gap-5 items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          خلاصه عملکرد
        </p>
      </div>
      <div className="max-w-[768px] mx-auto p-5 space-y-3 text-justify md:text-right leading-8">
        {isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : isLoading ? (
          <div className="flex flex-col gap-2">
            {new Array(10).fill('').map((_, index) => (
              <Skeleton key={index} className="w-full h-20" />
            ))}
          </div>
        ) : (
          <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            <AppointmentHistoryStatisticCard
              dayKey="today"
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
              title="امروز"
              appointmentsCount={data?.statistics.appointments_count.today ?? 0}
              reservedAppointmentsCount={
                data?.statistics.reserved_appointments_count.today ?? 0
              }
              repairRemindersCount={
                data?.statistics.repair_reminders_count.today ?? 0
              }
              icon={CalendarCheckIcon}
            />
            <AppointmentHistoryStatisticCard
              dayKey="tomorrow"
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
              title="فردا"
              appointmentsCount={
                data?.statistics.appointments_count.tomorrow ?? 0
              }
              reservedAppointmentsCount={
                data?.statistics.reserved_appointments_count.tomorrow ?? 0
              }
              repairRemindersCount={
                data?.statistics.repair_reminders_count.tomorrow ?? 0
              }
              icon={Calendar1Icon}
            />
            <AppointmentHistoryStatisticCard
              dayKey="two_next_day"
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
              title="پس فردا"
              appointmentsCount={
                data?.statistics.appointments_count.two_next_day ?? 0
              }
              reservedAppointmentsCount={
                data?.statistics.reserved_appointments_count.two_next_day ?? 0
              }
              repairRemindersCount={
                data?.statistics.repair_reminders_count.two_next_day ?? 0
              }
              icon={CalendarArrowUpIcon}
            />
            <Tabs
              dir="rtl"
              className={cn(
                'col-span-full w-full flex-1 flex flex-col z-10',
                !selectedDay && 'hidden',
              )}
              defaultValue="appointments"
            >
              <TabsList className="w-full gap-2">
                <TabsTrigger
                  value="appointments"
                  className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
                >
                  نوبت‌ها
                </TabsTrigger>
                <TabsTrigger
                  value="reservedAppointments"
                  className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
                >
                  رزرو شده‌ها
                </TabsTrigger>
                <TabsTrigger
                  value="repairReminder"
                  className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
                >
                  ترمیم‌ها
                </TabsTrigger>
              </TabsList>
              <TabsContent value="appointments" className="flex-1 py-5">
                {appointments && appointments.length > 0 ? (
                  <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                    {appointments.map((apt, index) => (
                      <div
                        key={index}
                        className="w-full flex flex-col bg-primary/15 rounded-l-[2.2rem] rounded-r-lg mt-3"
                        data-aos="fade-right"
                        data-aos-offset="-500"
                      >
                        <div className="flex">
                          <div className="flex-1 p-2">
                            <p className="text-xl font-bold text-primary">
                              {apt.service}
                            </p>
                            <p className="break-word text-gray-500">
                              {apt.name}
                            </p>
                            <p className="text-gray-500">{apt.phone_number}</p>
                          </div>
                          <div className="flex relative w-44 -mr-10">
                            <img
                              src={cardTimeBg}
                              className="absolute -top-[15px] w-full h-[124px]"
                            />
                            <p className="absolute z-[1] top-7 left-6 text-3xl text-white font-bold">
                              {apt.jalali_time || 'نامشخص'}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center flex items-center justify-center flex-col py-10 gap-5">
                    <FilePenIcon className="size-20 text-gray-300" />
                    <p className="text-gray-500">
                      لیست نوبت‌های این بخش خالی میباشد.
                    </p>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="reservedAppointments" className="flex-1 py-5">
                {reservedAppointments && reservedAppointments.length > 0 ? (
                  <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                    {reservedAppointments.map((reservedApt, index) => (
                      <div
                        key={index}
                        className="w-full flex flex-col bg-primary/15 rounded-l-[2.2rem] rounded-r-lg mt-3"
                        data-aos="fade-right"
                        data-aos-offset="-500"
                      >
                        <div className="flex">
                          <div className="flex-1 p-2">
                            <p className="text-xl font-bold text-primary">
                              {reservedApt.service}
                            </p>
                            <p className="break-word text-gray-500">
                              {reservedApt.name}
                            </p>
                            <p className="text-gray-500">
                              {reservedApt.phone_number}
                            </p>
                          </div>
                          <div className="flex relative w-44 -mr-10">
                            <img
                              src={cardTimeBg}
                              className="absolute -top-[15px] w-full h-[124px]"
                            />
                            <p className="absolute z-[1] top-7 left-6 text-3xl text-white font-bold">
                              {reservedApt.jalali_time || 'نامشخص'}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center flex items-center justify-center flex-col py-10 gap-5">
                    <CalendarCheckIcon className="size-20 text-gray-300" />
                    <p className="text-gray-500">
                      لیست نوبت‌های رزرو شده این بخش خالی میباشد.
                    </p>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="repairReminder" className="flex-1 py-5">
                {repairReminders && repairReminders.length > 0 ? (
                  <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                    {repairReminders.map((repair, index) => (
                      <div
                        key={index}
                        className="w-full flex flex-col gap-1 bg-primary/15 border shadow-sm rounded-3xl py-3 px-5"
                        data-aos="fade-right"
                        data-aos-offset="-500"
                      >
                        <p className="text-xl font-bold text-primary text-center">
                          {repair.service}
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 py-3 text-lg">
                            <p className="break-word text-gray-500">
                              {repair.name}
                            </p>
                            <p className="text-gray-500">
                              {repair.phone_number}
                            </p>
                          </div>
                          <img src={repairVector} className="w-[35%]" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center flex items-center justify-center flex-col py-10 gap-5">
                    <CalendarHeartIcon className="size-20 text-gray-300" />
                    <p className="text-gray-500">
                      لیست ترمیم‌های این بخش خالی میباشد.
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentHistory;
