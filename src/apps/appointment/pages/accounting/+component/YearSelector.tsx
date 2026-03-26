import { Dispatch, SetStateAction, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRightIcon, CheckIcon, SquareSigmaIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import moment from 'jalali-moment';
import { cn } from '@/utils/cn';
import { Input } from '@/components/ui/input';
import { numberOnInputHandler } from '@/utils/fa-to-en-numbers';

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
  setYear: Dispatch<SetStateAction<string | undefined>>;
  onClose?: () => void;
};

const YearSelector = ({ setYear, onClose }: Props) => {
  const [optionType, setOptionType] = useState<
    'lastYear' | 'currentYear' | 'custom'
  >('currentYear');
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<{ year: string }>({
    defaultValues: {
      year: '',
    },
  });
  const lastYearHandler = () => {
    const jalaliMoment = moment().locale('fa');
    const lastJYear = jalaliMoment.subtract(1, 'jYear').format('YYYY');
    setYear(lastJYear);
  };
  const currentYearHandler = () => {
    const jalaliMoment = moment().locale('fa');
    const currentJYear = jalaliMoment.format('YYYY');
    setYear(currentJYear);
  };
  const customYearHandler = handleSubmit((data) => setYear(data.year));
  const submitYearHandler = () => {
    switch (optionType) {
      case 'lastYear':
        lastYearHandler();
        break;
      case 'currentYear':
        currentYearHandler();
        break;
      case 'custom':
        customYearHandler();
        break;
      default:
        break;
    }
  };
  return (
    <div className="w-full py-3 flex flex-col items-center justify-center">
      <p className="text-center font-bold text-lg">
        سال مورد نظر خود را انتخاب نمایید:
      </p>
      <div className="w-full grid grid-cols-2 gap-2 my-5">
        <DateOption
          label="سال گذشته"
          onClick={() => setOptionType('lastYear')}
          isActive={optionType === 'lastYear'}
        />
        <DateOption
          label="امسال"
          onClick={() => setOptionType('currentYear')}
          isActive={optionType === 'currentYear'}
        />
        <DateOption
          className="col-span-2"
          label="سال مشخص"
          onClick={() => setOptionType('custom')}
          isActive={optionType === 'custom'}
        />
      </div>
      {optionType === 'custom' && (
        <Input
          wrapperClassName="w-3/4 lg:w-fit"
          className="mb-5"
          label="سال (شمسی)"
          placeholder="مثال: 1404"
          required
          // type="number"
          inputMode="numeric"
          {...register('year', {
            required: true,
            maxLength: {
              value: 4,
              message: 'حداکثر تعداد ارقام مجاز 4 رقم میباشد',
            },
            validate: (value) => {
              const isNumeric = /^[0-9]+$/.test(value.toString());
              if (!isNumeric) return 'مقدار وارد شده صحیح نیست.';
              if (+value < 1360 || +value >= 1499)
                return 'مقدار وارد شده صحیح نیست.';
            },
          })}
          error={errors.year}
          onInput={numberOnInputHandler}
        />
      )}
      <Button
        className="mt-5 px-16 mx-auto"
        size="lg"
        onClick={submitYearHandler}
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

export default YearSelector;
