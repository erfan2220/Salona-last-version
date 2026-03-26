// import { useEffect, useMemo, useState } from 'react';
// import { Accordion } from '@/components/ui/accordion';
// import { Alert } from '@/components/ui/alert-dialog';
// import {
//   useDeleteAppointment,
//   useGetAppointmentsInMonth,
//   useToggleAppointment,
// } from '@appointment/services/Appointments';
// import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
// import moment from 'jalali-moment';
// import { IAppointment } from '@appointment/utils/types';
// import { Skeleton } from '@/components/ui/skeleton';

// const jalaliMoment = moment().locale('fa');
// const currentMonth = jalaliMoment.format('jYYYY-jMM');
// const today = jalaliMoment.clone();
// const oneMonthLater = today.clone().add(1, 'month');
// const nextMonth = oneMonthLater.format('jYYYY-jMM');

// const dayNames = [
//   'شنبه',
//   'یک‌شنبه',
//   'دوشنبه',
//   'سه‌شنبه',
//   'چهارشنبه',
//   'پنج‌شنبه',
//   'جمعه',
// ];
// const getPersianDaysFromToday = (): {
//   monthName: string;
//   dayName: string;
//   date: string;
// }[] => {
//   const days: { monthName: string; dayName: string; date: string }[] = [];
//   const currentDate = today.clone();
//   while (
//     currentDate.isBefore(oneMonthLater) ||
//     currentDate.isSame(oneMonthLater, 'day')
//   ) {
//     const dayIndex = (currentDate.day() + 1) % 7;
//     const dayName = dayNames[dayIndex];
//     const monthName = currentDate.format('jMMMM');
//     days.push({
//       monthName,
//       dayName,
//       date: currentDate.format('jYYYY-jMM-jDD'),
//     });
//     currentDate.add(1, 'day');
//   }
//   return days;
// };

// const Appointments = () => {
//   const [days, setDays] = useState<
//     { monthName: string; dayName: string; date: string }[]
//   >([]);
//   // ============================================
//   // ================ READ ======================
//   // ============================================
//   const {
//     data: currentMonthData,
//     isLoading: currentMonthLoading,
//     isError: currentMonthIsError,
//     error: currentMonthError,
//     refetch: currentMonthRefetch,
//   } = useGetAppointmentsInMonth(currentMonth);
//   const {
//     data: nextMonthData,
//     isLoading: nextMonthLoading,
//     isError: nextMonthIsError,
//     error: nextMonthError,
//     refetch: nextMonthRefetch,
//   } = useGetAppointmentsInMonth(nextMonth);
//   // ============================================
//   // ============= TOGGLE STATUS ================
//   // ============================================
//   const {
//     mutate: toggleAppointment,
//     isPending: toggleAppointmentPending,
//     variables: toggleAppointmentVariables,
//   } = useToggleAppointment();
//   // ============================================
//   // ================ DELETE ====================
//   // ============================================
//   const {
//     mutate: deleteAppointment,
//     isPending: deleteAppointmentPending,
//     variables: deletedAppointmentId,
//   } = useDeleteAppointment();
//   const deleteAppointmentHandler = (appointmentId: string) => {
//     Alert.fire({
//       text: 'آیا از حذف این نوبت اطمینان دارید؟',
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonText: 'بله',
//       cancelButtonText: 'خیر',
//     }).then((result) => {
//       if (result.isConfirmed) deleteAppointment(appointmentId);
//     });
//   };
//   // ============================================
//   useEffect(() => {
//     const days = getPersianDaysFromToday();
//     setDays(days);
//   }, []);
//   const groupedAppointmentsByDate = useMemo(() => {
//     if (!currentMonthData?.appointments || !nextMonthData?.appointments)
//       return {};
//     const mergedData = [
//       ...currentMonthData.appointments,
//       ...nextMonthData.appointments,
//     ];
//     const groupedByDate = mergedData.reduce(
//       (acc: Record<string, IAppointment[]>, obj: IAppointment) => {
//         const date = obj.date;
//         if (!acc[date]) acc[date] = [];
//         acc[date].push(obj);
//         return acc;
//       },
//       {},
//     );
//     return groupedByDate;
//   }, [currentMonthData, nextMonthData]);
//   // ============================================

//   return (
//     <div className="min-h-screen">
//       <div className="relative flex flex-col gap-5 items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
//         <p
//           className="text-center text-2xl font-bold text-gray-700"
//           data-aos="fade-up"
//         >
//           نوبت ها در یک نگاه
//         </p>
//       </div>
//       <div className="max-w-[768px] mx-auto p-5 space-y-3 text-justify md:text-right leading-8">
//         {/* <img src={} className="w-52 lg:w-64 h-auto mx-auto -translate-y-20 -mb-20" /> */}
//         {currentMonthIsError ? (
//           <ErrorComponentFallback
//             error={currentMonthError}
//             refetch={currentMonthRefetch}
//           />
//         ) : nextMonthIsError ? (
//           <ErrorComponentFallback
//             error={nextMonthError}
//             refetch={nextMonthRefetch}
//           />
//         ) : currentMonthLoading || nextMonthLoading ? (
//           <div className="flex flex-col gap-2">
//             {new Array(10).fill('').map((_, index) => (
//               <Skeleton key={index} className="w-full h-20" />
//             ))}
//           </div>
//         ) : (
//           <Accordion type="single" collapsible className="space-y-2">
//             {days.map((day, index) => (
//               <AppointmentItem
//                 key={index}
//                 day={day}
//                 appointments={groupedAppointmentsByDate[day.date] || []}
//                 onToggleStatus={toggleAppointment}
//                 toggledItemId={toggleAppointmentVariables?.id}
//                 togglePending={toggleAppointmentPending}
//                 onDelete={deleteAppointmentHandler}
//                 deletedItemId={deletedAppointmentId}
//                 deletePending={deleteAppointmentPending}
//               />
//             ))}
//           </Accordion>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Appointments;
