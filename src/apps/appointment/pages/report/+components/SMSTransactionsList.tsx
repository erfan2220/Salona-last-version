import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetAllSMSTransactions } from '@appointment/services/Report';
import { formatPersianDate } from '@/utils/date-time';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { PaletteIcon } from 'lucide-react';

const SMSColorMap: Record<string, string> = {
  'پیامک ثبت نوبت': 'bg-green-100',
  'پیامک تغییر زمان نوبت': 'bg-amber-100',
  'پیامک ثبت نوبت و پیامک یادآوری': 'bg-lime-100',
  'پیامک یادآوری در ویرایش': 'bg-orange-100',
  'پیامک یادآوری ترمیم': 'bg-cyan-100',
  'پیامک یادآوری': 'bg-rose-100',
  'ارسال پیامک تخفیفکده': 'bg-stone-100',
  'ارسال پیامک تخفیف ترمیم': 'bg-indigo-100',
};
const SMSTransactionsList = () => {
  const { data, isLoading, error, isError, refetch } = useGetAllSMSTransactions();
  return (
    <div className="relative flex flex-col gap-5 items-center justify-start p-5 bg-white flex-1 overflow-hidden">
      {isError ? (
        <ErrorComponentFallback error={error} refetch={refetch} />
      ) : isLoading ? (
        new Array(3)
          .fill('')
          .map((_, index) => <Skeleton key={index} className="w-full h-32" />)
      ) : data?.sms_transactions && data.sms_transactions.length > 0 ? (
        <>
          <div className="max-w-[800px] w-full flex flex-col gap-2">
            <Accordion type="single" collapsible>
              <AccordionItem value="color-palette">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-lg text-center">
                    گزارش SMS های ارسالی
                  </p>
                  <div>
                    <AccordionTrigger className="[&>svg]:hidden">
                      <Button size="sm">
                        <PaletteIcon />
                        راهنمای رنگ‌ها
                      </Button>
                    </AccordionTrigger>
                  </div>
                </div>
                <AccordionContent>
                  <ul className="w-full shadow border p-2 rounded-sm flex flex-col items-start gap-3 text-sm">
                    {Object.entries(SMSColorMap).map(([key, value]) => (
                      <li className="flex items-center justify-center gap-2">
                        <div
                          className={`size-4 rounded-full border border-gray-400 ${value}`}
                        ></div>
                        {key}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
          {data.sms_transactions.map((sms) => {
            const [date, time] = sms.date_time ? sms.date_time.split(' ') : [];
            return (
              <div
                key={sms.transaction_id}
                className={`w-full max-w-[800px] mx-auto flex flex-col rounded-xl p-3 text-gray-900 space-y-3 ${
                  SMSColorMap[sms.description] ?? 'bg-primary/15'
                }`}
                data-aos="fade-left"
                data-aos-offset="-300"
              >
                {sms.description && (
                  <p>
                    <span className="text-gray-600 text-sm">توضیحات:</span>{' '}
                    {sms.description}
                  </p>
                )}
                <p>
                  <span className="text-gray-600 text-sm">تاریخ و ساعت:</span>{' '}
                  {date && time
                    ? `${formatPersianDate(date)} - ${time}`
                    : 'نامشخص'}
                </p>
                <p>
                  <span className="text-gray-600 text-sm">دریافت کننده:</span>{' '}
                  {sms.receiver}
                </p>
                <p>
                  <span className="text-gray-600 text-sm">
                    تعداد پیام های مصرف شده:
                  </span>{' '}
                  {sms.amount}
                </p>
              </div>
            );
          })}
        </>
      ) : (
        <>
          <div className="w-full max-w-[450px] -my-16 md:-my-20">
            <DotLottieReact
              height="100%"
              width="100%"
              src="/lotties/calendar-booking.lottie"
              loop
              autoplay
            />
          </div>
          <p className="text-lg text-gray-400 mt-5">
            لیست SMSهای ارسالی شما خالی میباشد.
          </p>
        </>
      )}
    </div>
  );
};

export default SMSTransactionsList;
