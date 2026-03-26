import { Dispatch, SetStateAction, useState } from 'react';
import { IRangeDates } from '@/apps/appointment/utils/types';
import { Button } from '@/components/ui/button';
import { ArrowRightIcon, CheckIcon, SquareSigmaIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { DateTimeInput } from '@/components/DateTimeInput';
import moment from 'jalali-moment';
import { cn } from '@/utils/cn';

const DateOption = ({
  className,
  isActive,
  label,
  onClick,
}: {
  className?: string;
  isActive: boolean;
  label: string;
  onClick: () => void;
}) => (
  <button
    className={cn(
      'w-full bg-gray-50 flex items-center justify-start gap-3 p-2 border border-gray-300 rounded-lg shadow-sm cursor-pointer',
      isActive && 'bg-primary/10 border-primary',
      className,
    )}
    onClick={onClick}
  >
    {isActive ? (
      <div className="size-5 flex items-center justify-center bg-gray-100 shadow-sm border border-primary rounded-full">
        <CheckIcon className="text-primary" />
      </div>
    ) : (
      <div className="size-5 bg-gray-200 shadow-sm border border-gray-400 rounded-full"></div>
    )}
    <p>{label}</p>
  </button>
);

type Props = {
  setDates: Dispatch<SetStateAction<IRangeDates | undefined>>;
  onClose?: () => void;
};

const WeekSelector = ({ setDates, onClose }: Props) => {
  const [optionType, setOptionType] = useState<
    'lastWeek' | 'currentWeek' | 'custom'
  >('currentWeek');
  const { control, handleSubmit } = useForm<IRangeDates>({
    defaultValues: {
      startDate: '',
      endDate: '',
    },
  });
  const lastWeekHandler = () => {
    const jalaliMoment = moment().locale('fa');
    const startDate = jalaliMoment
      .subtract(1, 'week')
      .startOf('week')
      .format('YYYY-MM-DD');
    const endDate = jalaliMoment.endOf('week').format('YYYY-MM-DD');
    setDates({ startDate, endDate });
  };
  const currentWeekHandler = () => {
    const jalaliMoment = moment().locale('fa');
    const startDate = jalaliMoment.startOf('week').format('YYYY-MM-DD');
    const endDate = jalaliMoment.endOf('week').format('YYYY-MM-DD');
    setDates({ startDate, endDate });
  };
  const customDatesHandler = handleSubmit((data) => setDates(data));
  const submitDateHandler = () => {
    switch (optionType) {
      case 'lastWeek':
        lastWeekHandler();
        break;
      case 'currentWeek':
        currentWeekHandler();
        break;
      case 'custom':
        customDatesHandler();
        break;

      default:
        break;
    }
  };
  return (
    <div className="w-full py-3 flex flex-col items-center justify-center">
      <p className="text-center font-bold text-lg">
        تاریخ مورد نظر خود را انتخاب نمایید:
      </p>
      <div className="w-full grid grid-cols-2 gap-2 my-5">
        <DateOption
          label="هفته گذشته"
          onClick={() => setOptionType('lastWeek')}
          isActive={optionType === 'lastWeek'}
        />
        <DateOption
          label="این هفته"
          onClick={() => setOptionType('currentWeek')}
          isActive={optionType === 'currentWeek'}
        />
        <DateOption
          className="col-span-2"
          label="بازه مشخص"
          onClick={() => setOptionType('custom')}
          isActive={optionType === 'custom'}
        />
      </div>
      {optionType === 'custom' && (
        <div className="w-full lg:w-3/4 grid grid-cols-2 gap-3 mb-5">
          <DateTimeInput
            label="تاریخ شروع"
            required
            name="startDate"
            type="date"
            output="persianDate"
            control={control}
            rules={{ required: true }}
            mobileMode
          />
          <DateTimeInput
            label="تاریخ پایان"
            required
            name="endDate"
            type="date"
            output="persianDate"
            control={control}
            rules={{
              required: true,
              validate: (v, formValues) => {
                const jalaliDate1 = moment(v, 'jYYYY-jMM-jDD');
                const jalaliDate2 = moment(
                  formValues.startDate,
                  'jYYYY-jMM-jDD',
                );
                const isDate1AfterDate2 = jalaliDate1.isAfter(jalaliDate2);
                const isDate1SameDate2 = jalaliDate1.isSame(jalaliDate2);
                if (!isDate1AfterDate2 && !isDate1SameDate2)
                  return 'تاریخ پایان باید بعد از تاریخ شروع باشد.';
                const diffDays = jalaliDate1.diff(jalaliDate2, 'days');
                if (diffDays > 7)
                  return 'تاریخ پایان نمیتواند بیشتر از 7 روز بعد از تاریخ شروع باشد.';
                return true;
              },
            }}
            mobileMode
          />
        </div>
      )}
      <Button
        className="mt-5 px-16 mx-auto"
        size="lg"
        onClick={submitDateHandler}
      >
        <SquareSigmaIcon className="!size-6" />
        محاسبه
      </Button>
      {onClose && (
        <Button
          className="mt-2 px-16 mx-auto"
          size="lg"
          variant="outline"
          onClick={onClose}
        >
          <ArrowRightIcon />
          بازگشت
        </Button>
      )}
    </div>
  );
};

export default WeekSelector;
