import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import moment from 'jalali-moment';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import {
  useGetReservedAppointmentsInMonth,
  useRejectReservedAppointment,
} from '@appointment/services/ReservedAppointment';
import { Button } from '@/components/ui/button';
import { formatPersianDate } from '@/utils/date-time';
import { Calendar, MapDaysProps } from 'react-multi-date-picker';
import { calendarDayNames } from '@appointment/utils/constants';
import { Link, useSearchParams } from 'react-router-dom';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import 'react-multi-date-picker/styles/colors/purple.css';
import { farsiDigitsConverter } from '@/utils/fa-to-en-numbers';
import { IReservedAppointment } from '@appointment/utils/types';
import DateObject from 'react-date-object';
import { appointmentRoutes } from '@appointment/routes';
import club from '@appointment/assets/images/club.svg';
import clip from '@appointment/assets/images/clip.png';
import { Alert } from '@/components/ui/alert-dialog';

const jalaliMoment = moment().locale('fa');
const default_year = jalaliMoment.format('jYYYY');
const default_month = jalaliMoment.format('jMM');
const default_day = jalaliMoment.format('jDD');

const ReservedAppointments = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const year = searchParams.get('year') || default_year;
  const month = searchParams.get('month') || default_month;
  const day = searchParams.get('day') || default_day;
  const calendarRef = useRef();
  const {
    data: monthReservedAppointments,
    isLoading: monthReservedAppointmentsLoading,
    isError: monthReservedAppointmentsIsError,
    error: monthReservedAppointmentsError,
    refetch: monthReservedAppointmentsRefetch,
  } = useGetReservedAppointmentsInMonth(`${year}-${month}`);
  // ============================================
  const groupedReservedAppointmentsByDate = useMemo(() => {
    if (!monthReservedAppointments?.length) return {};
    const groupedByDate = monthReservedAppointments.reduce(
      (
        acc: Record<string, IReservedAppointment[]>,
        obj: IReservedAppointment,
      ) => {
        const date = obj.creation_time.split(' ')[0];
        if (!acc[date]) acc[date] = [];
        acc[date].push(obj);
        return acc;
      },
      {},
    );
    return groupedByDate;
  }, [monthReservedAppointments]);
  const selectedDateAppointment = useMemo(
    () => groupedReservedAppointmentsByDate[`${year}-${month}-${day}`],
    [groupedReservedAppointmentsByDate, year, month, day],
  );
  // ============================================
  // ================ REJECT ====================
  // ============================================
  const { mutate: rejectReservedAppointment } = useRejectReservedAppointment();
  const rejectReservedAppointmentHandler = (reserevedAptId?: number) => {
    if (!reserevedAptId) return;
    Alert.fire({
      text: 'آیا از لغو این درخواست رزرو نوبت اطمینان دارید؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed) {
        rejectReservedAppointment(reserevedAptId);
      }
    });
  };
  // ============================================
  const calendarMapDaysHandler = useCallback(
    ({ date }: MapDaysProps) => {
      const dayDate = moment(date.toDate(), 'YYYY-MM-DD')
        .locale('fa')
        .format('jYYYY-jMM-jDD');
      const appointments = groupedReservedAppointmentsByDate[dayDate];
      if (appointments?.length > 0) {
        const unConfirmedCount = appointments.filter(
          (apt) => !apt.confrimed,
        ).length;
        return {
          className: 'bg-primary text-white',
          children: (
            <div className="relative pt-1">
              {date.format('D')}
              <div
                className={`size-4 absolute -top-2 -right-2 text-xs rounded-full shadow-lg flex items-center justify-center pt-1 ${
                  unConfirmedCount > 0 ? ' bg-red-500' : ' bg-secondary'
                }`}
              >
                {appointments.length}
              </div>
            </div>
          ),
        };
      }
      return {};
    },
    [groupedReservedAppointmentsByDate],
  );
  const [calendarValue, setCalendarValue] = useState<Date>(new Date());
  const onChangeHandler = (date: DateObject) => {
    const newValue = date.toDate();
    setCalendarValue(newValue);
    const jalaliDate = moment(newValue, 'YYYY/MM/DD')
      .locale('fa')
      .format('YYYY/MM/DD');
    const splitedDate = jalaliDate.split('/');
    const year = farsiDigitsConverter(splitedDate[0]);
    const month = farsiDigitsConverter(splitedDate[1]);
    const day = farsiDigitsConverter(splitedDate[2]);
    setSearchParams({ year, month, day });
  };
  useEffect(() => {
    if (year && month && day) {
      const gregorian = moment(
        `${year}-${month}-${day}`,
        'jYYYY-jMM-jDD',
      ).format('YYYY-MM-DD');
      setCalendarValue(new Date(gregorian));
    }
  }, []);
  // ============================================

  return (
    <div className="min-h-screen">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          نوبت های رزرو شده من
        </p>
      </div>
      <div className="report_calendar_wrapper flex flex-col items-center justify-center gap-5 xl:scale-105 -mt-14">
        {monthReservedAppointmentsLoading ? (
          <div className="bg-white z-10 shadow-lg rounded-xl p-2">
            <div className="flex items-center justify-between mb-2">
              <Skeleton className="w-5 h-5 rounded-full" />
              <Skeleton className="w-12 h-5 rounded-full" />
              <Skeleton className="w-5 h-5 rounded-full" />
            </div>
            <div className="flex items-center justify-between gap-4">
              {new Array(7).fill('').map((_, index) => (
                <Skeleton key={index} className="w-8 h-5 rounded-full" />
              ))}
            </div>
            <Skeleton className="w-full h-52 my-2" />
            <Skeleton className="w-full h-8" />
          </div>
        ) : (
          <Calendar
            weekDays={calendarDayNames}
            ref={calendarRef}
            value={calendarValue}
            className="relative purple"
            calendar={persian}
            locale={persian_fa}
            mapDays={calendarMapDaysHandler}
            onMonthChange={onChangeHandler}
            onYearChange={onChangeHandler}
            onChange={onChangeHandler}
          >
            <Button
              size="sm"
              className="my-2 w-[90%]"
              onClick={() => onChangeHandler(new DateObject())}
            >
              برو به امروز
            </Button>
          </Calendar>
        )}
      </div>
      <br />
      <div className="max-w-4xl mx-auto p-5 space-y-3 md:text-right leading-8">
        {monthReservedAppointmentsIsError ? (
          <ErrorComponentFallback
            error={monthReservedAppointmentsError}
            refetch={monthReservedAppointmentsRefetch}
          />
        ) : monthReservedAppointmentsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {new Array(5).fill('').map((_, index) => (
              <Skeleton key={index} className="w-full h-64" />
            ))}
          </div>
        ) : selectedDateAppointment?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {selectedDateAppointment.map((apt, index) => {
              const [date, time] = apt.creation_time.split(' ');
              return (
                <div
                  key={index}
                  className="w-full text-primary flex flex-col max-w-[800px] mx-auto shadow-[1px_15px_0px_0px_#f2d5ff] border rounded-2xl p-5 mb-7"
                >
                  <div className="flex gap-5">
                    <div className="flex-1">
                      <img
                        src={club}
                        className="max-w-28 sm:max-w-32 mx-auto mb-3"
                      />
                      <p className="font-bold">{apt.name}</p>
                      <p className="font-bold text-gray-500">
                        {apt.phone_number}
                      </p>
                      <p>
                        <b>خدمات:</b>{' '}
                        <span className="text-gray-500">{apt.service}</span>
                      </p>
                      {apt.confrimed ? (
                        <p>
                          <b>وضعیت:</b>{' '}
                          <b className="text-green-500">ثبت شده</b>
                        </p>
                      ) : (
                        <p>
                          <b>وضعیت:</b>{' '}
                          <b className="text-rose-500">ثبت نشده</b>
                        </p>
                      )}
                    </div>
                    <div className="-mt-8 flex flex-col items-center justify-start">
                      <div className="relative bg-[#f2d5ff] shadow-md flex flex-col w-fit items-center justify-center gap-3 pb-5 pt-8 px-6 rounded-b-full">
                        <img
                          src={clip}
                          className="w-10 h-auto absolute -top-5"
                        />
                        {!apt.confrimed && (
                          <>
                            <Link
                              to={appointmentRoutes.confirmReservation.replace(
                                ':reserveId',
                                apt.id.toString(),
                              )}
                              className="bg-white rounded-full size-14 flex items-center justify-center text-center leading-4"
                            >
                              ثبت نوبت
                            </Link>
                            <button
                              className="bg-rose-50 text-sm text-rose-500 rounded-full size-14 flex items-center justify-center text-center leading-4"
                              onClick={() =>
                                rejectReservedAppointmentHandler(apt.id)
                              }
                            >
                              لغو
                              <br />
                              نوبت
                            </button>
                          </>
                        )}
                        <a
                          href={`tel:${apt.phone_number}`}
                          className="bg-white rounded-full size-14 flex items-center justify-center text-center"
                        >
                          <svg
                            stroke="currentColor"
                            fill="currentColor"
                            stroke-width="0"
                            viewBox="0 0 512 512"
                            height="1.2rem"
                            width="1.2rem"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M280 0C408.1 0 512 103.9 512 232c0 13.3-10.7 24-24 24s-24-10.7-24-24c0-101.6-82.4-184-184-184c-13.3 0-24-10.7-24-24s10.7-24 24-24zm8 192a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm-32-72c0-13.3 10.7-24 24-24c75.1 0 136 60.9 136 136c0 13.3-10.7 24-24 24s-24-10.7-24-24c0-48.6-39.4-88-88-88c-13.3 0-24-10.7-24-24zM117.5 1.4c19.4-5.3 39.7 4.6 47.4 23.2l40 96c6.8 16.3 2.1 35.2-11.6 46.3L144 207.3c33.3 70.4 90.3 127.4 160.7 160.7L345 318.7c11.2-13.7 30-18.4 46.3-11.6l96 40c18.6 7.7 28.5 28 23.2 47.4l-24 88C481.8 499.9 466 512 448 512C200.6 512 0 311.4 0 64C0 46 12.1 30.2 29.5 25.4l88-24z"></path>
                          </svg>
                        </a>
                      </div>
                      <div className="flex flex-col text-center mt-2 space-y-2 text-sm">
                        <p className="font-bold">زمان درخواست:</p>
                        <p className="text-gray-500">
                          {formatPersianDate(date)} - {time.slice(0, 5)}
                        </p>
                      </div>
                    </div>
                  </div>
                  {apt.description && (
                    <p className="text-gray-500">
                      <b className="text-primary">توضیحات:</b> {apt.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center flex items-center justify-center flex-col">
            <div className="w-full max-w-[300px] -mt-10">
              <DotLottieReact
                height="100%"
                width="100%"
                src="/lotties/empty-transaction.lottie"
                loop
                autoplay
              />
            </div>
            <p className="text-lg">
              هیچ درخواست رزرو نوبتی در تاریخ
              <b> {`${year}/${month}/${day}`} </b>وجود ندارد!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReservedAppointments;
