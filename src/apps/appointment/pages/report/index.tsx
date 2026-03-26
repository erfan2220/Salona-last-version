import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './custom-calendar.css';
import { cn } from '@/utils/cn';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Calendar, DateObject, MapDaysProps } from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import 'react-multi-date-picker/styles/colors/purple.css';
import moment from 'jalali-moment';
import { farsiDigitsConverter } from '@/utils/fa-to-en-numbers';
import { useGetAppointmentsInMonth } from '@appointment/services/Appointments';
import { useLocation, useSearchParams } from 'react-router-dom';
import { IAppointment, IRepair } from '@appointment/utils/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetRepairsInMonth } from '@appointment/services/Report';
import supportVector from '@appointment/assets/images/support.svg';
import SMSTransactionsList from './+components/SMSTransactionsList';
import AppiontmentList from './+components/AppiontmentList';
import RepairList from './+components/RepairList';
import { calendarDayNames } from '@appointment/utils/constants';
import { useGetUserInfo } from '@appointment/services/User';
import { AbilityActionEnum } from '@appointment/utils/enums';

const jalaliMoment = moment().locale('fa');
const default_year = jalaliMoment.format('jYYYY');
const default_month = jalaliMoment.format('jMM');
const default_day = jalaliMoment.format('jDD');

const Report = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { hash } = useLocation();
  const year = searchParams.get('year') || default_year;
  const month = searchParams.get('month') || default_month;
  const day = searchParams.get('day') || default_day;
  const calendarRef = useRef();
  const [activeTab, setActiveTab] = useState<
    'appointments' | 'repairs' | 'sms'
  >('appointments');
  const { data: userInfo } = useGetUserInfo();
  // ============================================
  // ============== APPOINTMENTS ================
  // ============================================
  const { data: monthAppointments, isLoading: monthAppointmentsLoading } =
    useGetAppointmentsInMonth(`${year}-${month}`);
  const groupedAppointmentsByDate = useMemo(() => {
    if (!monthAppointments?.appointments?.length) return {};
    const groupedByDate = monthAppointments.appointments.reduce(
      (acc: Record<string, IAppointment[]>, obj: IAppointment) => {
        const date = obj.date;
        if (!acc[date]) acc[date] = [];
        acc[date].push(obj);
        return acc;
      },
      {},
    );
    return groupedByDate;
  }, [monthAppointments]);
  const selectedDateAppointment = useMemo(
    () => groupedAppointmentsByDate[`${year}-${month}-${day}`],
    [groupedAppointmentsByDate, year, month, day],
  );
  // ============================================
  // ================ REPAIRS ===================
  // ============================================
  const { data: monthRepairs, isLoading: monthRepairsLoading } =
    useGetRepairsInMonth(`${year}-${month}`);
  const groupedRepairsByDate = useMemo(() => {
    if (!monthRepairs?.repairs?.length) return {};
    const groupedByDate = monthRepairs.repairs.reduce(
      (acc: Record<string, IRepair[]>, obj: IRepair) => {
        const date = obj.jalali_date;
        if (!acc[date]) acc[date] = [];
        acc[date].push(obj);
        return acc;
      },
      {},
    );
    return groupedByDate;
  }, [monthRepairs]);
  const selectedDateRepair = useMemo(
    () => groupedRepairsByDate[`${year}-${month}-${day}`],
    [groupedRepairsByDate, year, month, day],
  );
  // ============================================
  const calendarMapDaysHandler = useCallback(
    ({ date }: MapDaysProps) => {
      const dayDate = moment(date.toDate(), 'YYYY-MM-DD')
        .locale('fa')
        .format('jYYYY-jMM-jDD');
      if (activeTab === 'appointments') {
        const appointments = groupedAppointmentsByDate[dayDate];
        if (appointments?.length > 0)
          return {
            className: 'bg-primary text-white',
            children: (
              <div className="relative pt-1">
                {date.format('D')}
                <div className="size-4 absolute -top-2 -right-2 bg-secondary text-xs rounded-full shadow-lg flex items-center justify-center pt-1">
                  {appointments.length}
                </div>
              </div>
            ),
          };
        return {};
      } else {
        const repairs = groupedRepairsByDate[dayDate];
        if (repairs?.length > 0)
          return {
            className: 'bg-primary text-white',
            children: (
              <div className="relative pt-1">
                {date.format('D')}
                <div className="size-4 absolute -top-2 -right-2 bg-secondary text-xs rounded-full shadow-lg flex items-center justify-center pt-1">
                  {repairs.length}
                </div>
              </div>
            ),
          };
        return {};
      }
    },
    [activeTab, groupedAppointmentsByDate, groupedRepairsByDate],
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
  useEffect(() => {
    if (hash === '#repairs') setActiveTab('repairs');
  }, [hash]);
  // ============================================
  return (
    <div className="min-h-screen flex flex-col">
      <div className="relative w-full flex flex-col items-center justify-end pb-10 pt-24 bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat">
        <div
          className={cn(
            'report_calendar_wrapper flex flex-col items-center justify-center gap-5 xl:scale-105',
            activeTab === 'sms' && 'hidden',
          )}
        >
          {monthAppointmentsLoading ? (
            <div className="bg-white shadow-lg rounded-xl p-2">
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
        <div
          className={cn(
            'flex flex-col items-center justify-center',
            activeTab !== 'sms' && 'hidden',
          )}
        >
          <img
            src={supportVector}
            className="w-80 sm:w-96 max-w-[90%] h-auto"
          />
        </div>
      </div>
      <Tabs
        dir="rtl"
        className="w-full flex-1 flex flex-col -mt-5 z-10"
        value={activeTab}
        onValueChange={(v) => {
          setActiveTab(v as 'appointments' | 'repairs' | 'sms');
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { page, ...rest } = Object.fromEntries(searchParams);
          // Remove page to seprate pagination on each tab
          setSearchParams(rest);
        }}
      >
        <TabsList className="w-full gap-2 px-2">
          <TabsTrigger
            value="appointments"
            className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
          >
            نوبت‌ها
          </TabsTrigger>
          {userInfo?.userAccesses[AbilityActionEnum.REPAIR_REMINDER] && (
            <TabsTrigger
              value="repairs"
              className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
            >
              ترمیم‌ها
            </TabsTrigger>
          )}
          <TabsTrigger
            value="sms"
            className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
          >
            SMSها
          </TabsTrigger>
        </TabsList>
        <TabsContent value="appointments" className="flex-1">
          <AppiontmentList
            loading={monthAppointmentsLoading}
            items={selectedDateAppointment}
            selectedDate={`${year}/${month}/${day}`}
          />
        </TabsContent>
        <TabsContent value="repairs" className="flex-1">
          <RepairList
            loading={monthRepairsLoading}
            items={selectedDateRepair}
            selectedDate={`${year}/${month}/${day}`}
          />
        </TabsContent>
        <TabsContent value="sms" className="flex-1">
          <SMSTransactionsList />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Report;
