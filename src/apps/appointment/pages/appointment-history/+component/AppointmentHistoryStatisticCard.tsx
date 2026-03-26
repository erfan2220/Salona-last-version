import { Dispatch, SetStateAction } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRightIcon, EyeIcon, LucideIcon } from 'lucide-react';
import { AppointmentHistoryKeyType } from '@appointment/utils/types';
import { cn } from '@/utils/cn';

type Props = {
  dayKey: AppointmentHistoryKeyType;
  selectedDay: AppointmentHistoryKeyType | null;
  setSelectedDay: Dispatch<SetStateAction<AppointmentHistoryKeyType | null>>;
  title: string;
  appointmentsCount: number;
  reservedAppointmentsCount: number;
  repairRemindersCount: number;
  icon: LucideIcon;
};

const AppointmentHistoryStatisticCard = ({
  dayKey,
  selectedDay,
  setSelectedDay,
  title,
  appointmentsCount,
  reservedAppointmentsCount,
  repairRemindersCount,
  icon,
}: Props) => {
  const Icon = icon;
  const isActive = selectedDay === dayKey;
  return (
    <div
      className={cn(
        'relative bg-[#f8e9ff] flex flex-wrap items-center gap-5 p-3 shadow-md rounded-lg overflow-hidden transition-all',
        isActive
          ? '-translate-y-20 -mb-20 col-span-full'
          : selectedDay
          ? 'hidden'
          : '',
      )}
    >
      <div className="size-16 bg-white text-primary rounded-full flex items-center justify-center shadow-sm">
        <Icon className="size-10" strokeWidth={1} />
      </div>
      <div className="flex-1 whitespace-nowrap">
        <p className="text-xl font-bold">{title}</p>
        <p>
          <span>تعداد نوبت‌ها: </span>
          <b className="text-primary text-2xl">{appointmentsCount}</b>
        </p>
        <p>
          <span>تعداد نوبت‌های رزرو شده: </span>
          <b className="text-primary text-2xl">{reservedAppointmentsCount}</b>
        </p>
        <p>
          <span>تعداد ترمیم‌ها: </span>
          <b className="text-primary text-2xl">{repairRemindersCount}</b>
        </p>
        <Icon className="absolute -bottom-3 -left-3 size-20 opacity-10 text-primary" />
      </div>
      {isActive ? (
        <Button
          className="w-full z-10 border-primary"
          variant="outline"
          onClick={() => setSelectedDay(null)}
        >
          <ArrowRightIcon />
          بازگشت
        </Button>
      ) : (
        <Button
          className="w-full z-10 border-primary"
          variant="outline"
          onClick={() => setSelectedDay(dayKey)}
        >
          <EyeIcon />
          مشاهده جزئیات
        </Button>
      )}
    </div>
  );
};

export default AppointmentHistoryStatisticCard;
