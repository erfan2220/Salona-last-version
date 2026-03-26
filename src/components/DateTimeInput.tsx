import { useId } from 'react';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import {
  Controller,
  Control,
  FieldValues,
  RegisterOptions,
  Path,
  FieldError,
} from 'react-hook-form';
import { Input } from './ui/input';
import DatePicker, {
  CalendarProps,
  DateObject,
  DatePickerProps,
} from 'react-multi-date-picker';
// import TimePicker from 'react-multi-date-picker/plugins/time_picker';
import TimePicker from 'react-multi-date-picker/plugins/analog_time_picker';
import { toast } from 'react-hot-toast';
import { farsiDigitsConverter } from '@/utils/fa-to-en-numbers';
import 'react-multi-date-picker/styles/layouts/mobile.css';
import { useIsMobile } from '@/hooks/useIsMobile';

const ConvertTimeToDate = (time?: string): Date => {
  const now = new Date();
  if (!time) return now;
  const timeParts = time.split(':');
  const hours = +timeParts[0];
  const minutes = +timeParts[1];
  const seconds = +timeParts[2];
  now.setHours(hours, minutes, seconds, 0);
  return now;
};
const convertDateObjToTime = (dateObj: DateObject): string => {
  const date = dateObj.toDate();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
};
type CalendarAndDatePickerProps = DatePickerProps & CalendarProps;

interface Props<T extends FieldValues> extends CalendarAndDatePickerProps {
  type?: 'date' | 'time' | 'dateTime';
  output?: 'dateTime' | 'persianDateTime' | 'persianDate' | 'timeSpan';
  control: Control<T, unknown>;
  name: Path<T>;
  rules?: Omit<
    RegisterOptions<T>,
    'setValueAs' | 'disabled' | 'valueAsNumber' | 'valueAsDate'
  >;
  label?: string;
  required?: boolean;
  mobileMode?: boolean;
}

export const DateTimeInput = <T extends FieldValues>({
  type = 'date',
  output = 'dateTime',
  control,
  name,
  rules,
  label,
  required,
  mobileMode,
  ...rest
}: Props<T>) => {
  const _id = useId();
  const isMobile = useIsMobile();
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, name, value }, formState: { errors } }) => (
        <div className="flex flex-col">
          {label ? (
            <label htmlFor={_id} className="block mb-1">
              {label}
              {required ? (
                <sup className="text-red-500 font-bold">*</sup>
              ) : (
                <></>
              )}
            </label>
          ) : (
            <></>
          )}
          <DatePicker
            className={`purple ${
              mobileMode ? 'rmdp-mobile' : isMobile ? 'rmdp-mobile' : ''
            }`}
            portal
            calendar={persian}
            locale={persian_fa}
            format={
              type === 'time'
                ? 'HH:mm'
                : type === 'dateTime'
                  ? 'YYYY/MM/DD  HH:mm'
                  : 'YYYY/MM/DD'
            }
            plugins={[
              type === 'time' || type === 'dateTime' ? (
                <TimePicker hideSeconds />
              ) : (
                <></>
              ),
            ]}
            disableDayPicker={type === 'time' ? true : false}
            calendarPosition="bottom-right"
            value={
              value
                ? output === 'timeSpan'
                  ? ConvertTimeToDate(value)
                  : value
                : ''
            }
            onChange={(date: DateObject) => {
              if (date?.isValid) {
                if (output === 'timeSpan') onChange(convertDateObjToTime(date));
                // else if (output === 'persianDateTime'){}
                else if (output === 'persianDate') {
                  const d = new DateObject({
                    date,
                    calendar: persian,
                    locale: persian_fa,
                  }).format('YYYY-MM-DD');
                  onChange(farsiDigitsConverter(d));
                } else onChange(date.toDate().toISOString());
              } else {
                toast.error('لطفا مقادیر معتبر وارد نمایید');
              }
            }}
            render={
              <Input
                id={_id}
                className="text-center placeholder:text-center"
                placeholder={
                  type === 'time'
                    ? '--:--'
                    : type === 'dateTime'
                      ? '--/--/--  --:--'
                      : '--/--/--'
                }
                error={errors[name] as FieldError}
              />
            }
            {...rest}
          />
        </div>
      )}
    />
  );
};
