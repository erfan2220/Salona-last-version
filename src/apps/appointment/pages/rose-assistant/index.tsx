import { useGetRoseFullReport } from '@appointment/services/RoseAssistant';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import roseIcon from '@appointment/assets/images/explore-icons/rose.png';
import textBubble from '@appointment/assets/images/text-bubble.png';
import roseBusyDays from '@appointment/assets/images/rose-assistant/busy-days.png';
import roseWeeklyApts from '@appointment/assets/images/rose-assistant/weekly-appointment.png';
import roseLoyalty from '@appointment/assets/images/rose-assistant/loyalty.png';
import roseAbsents from '@appointment/assets/images/rose-assistant/absents.png';
import RoseReportCard from './+components/RoseReportCard';
import { HoverTooltip } from '@/components/ui/tooltip';
import { TypeAnimation } from 'react-type-animation';
import {
  CalendarHeartIcon,
  CrownIcon,
  DicesIcon,
  HandHeartIcon,
  PhoneCallIcon,
} from 'lucide-react';
import { formatPersianDate } from '@/utils/date-time';
import { useGetUserInfo } from '@appointment/services/User';
import { AbilityActionEnum } from '@appointment/utils/enums';
import { Button } from '@/components/ui/button';
import { appointmentRoutes } from '@appointment/routes';
import { Link } from 'react-router-dom';

const RoseAssistant = () => {
  const { data: userInfo } = useGetUserInfo();
  const { data, isLoading, error, isError, refetch } = useGetRoseFullReport();

  return (
    <div className="min-h-screen overflow-x-hidden">
      <div className="relative flex flex-col gap-5 items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <div className="w-[380px] lg:w-[460px] flex justify-end relative mt-32">
          <img
            src={roseIcon}
            className="w-52 lg:w-64 h-auto min-h-32"
            data-aos="fade-right"
          />
          <div
            className="absolute -top-1/4 right-1 w-60 lg:w-72 h-auto min-h-32 flex items-center justify-center"
            data-aos="fade-up"
          >
            <img src={textBubble} className="size-full" />
            <div
              className="absolute top-[46%] left-1/2 min-h-20 lg:left-1/2 -translate-y-1/2 -translate-x-1/2 w-3/4 text-sm leading-6"
              data-aos-delay="300"
            >
              <TypeAnimation
                sequence={[
                  'سلام مدیر قشنگم.\nرُز هستم دستیار هوشمندت🌹\nگزارش های کارمون رو برات آماده کردم.',
                ]}
                cursor={false}
                wrapper="div"
                className="text-sm"
                style={{ whiteSpace: 'pre-line' }}
                speed={50}
                repeat={0}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-[768px] mx-auto p-5 space-y-3 text-justify md:text-right leading-8">
        {isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : isLoading ? (
          <div className="flex flex-col gap-2">
            {new Array(4).fill('').map((_, index) => (
              <Skeleton key={index} className="w-full h-44" />
            ))}
          </div>
        ) : data ? (
          <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-24 lg:gap-y-20 mt-20">
            {/* <RoseReportCard
              title="شلوغ ترین روزهای ۳۰ روز گذشته"
              image={roseWeeklyApts}
            >
              <div className="mb-5 text-sm leading-6 text-justify">
                توی روزهای{' '}
                {data.top_days_last_30_days.map((day, index) => (
                  <Fragment key={index}>
                    <span className="bg-red-50 border-red-500 text-red-700 px-1 py-0.5 shadow-sm border-2 rounded-md text-center text-sm inline-block mx-0.5">
                      {day}
                    </span>
                    {data.top_days_last_30_days.length !== index + 1 && (
                      <span className="mx-1">و</span>
                    )}
                  </Fragment>
                ))}{' '}
                سرت حسابی شلوغ بوده! مشتری‌ها بیشتر ترجیح دادن در این روزها نوبت
                بگیرن.
              </div>
              <div className="mt-5 text-sm leading-6 text-justify">
                <HandHeartIcon className="inline ml-1 text-primary size-4" />
                <b className="text-primary">راهکار رز:</b> برای روزهای خلوت تر
                مثل{' '}
                {data.least_busy_days_last_30_days.map((day, index) => (
                  <Fragment key={index}>
                    <span className="bg-green-50 border-green-500 text-green-700 px-1 py-0.5 shadow-sm border-2 rounded-md text-center text-sm inline-block mx-0.5">
                      {day}
                    </span>
                    {data.least_busy_days_last_30_days.length !== index + 1 && (
                      <span className="mx-1">و</span>
                    )}
                  </Fragment>
                ))}
                ،تخفیف ویژه بذار تا مراجعات پخش‌تر بشن و فشارت کمتر شه.
              </div>
            </RoseReportCard> */}
            <RoseReportCard title="رو به پیشرفتی؟" image={roseWeeklyApts}>
              <p className="text-sm leading-6 text-justify">
                تعداد نوبت‌های هفته گذشته:
                <b className="inline-block text-xl translate-y-0.5 mx-1 px-2 rounded-md bg-white shadow-sm">
                  {' '}
                  {data.appointments_of_last_week}{' '}
                </b>
              </p>
              <p className="text-sm leading-6 text-justify mt-2">
                تعداد نوبت‌های این هفته تا به امروز:
                <b className="inline-block text-xl translate-y-0.5 mx-1 px-2 rounded-md bg-white shadow-sm">
                  {' '}
                  {data.appointments_of_this_week}{' '}
                </b>
              </p>
              {data.appointments_of_this_week ===
              data.appointments_of_last_week ? (
                <p className="mt-5 text-sm leading-6 text-justify">
                  <HandHeartIcon className="inline ml-1 text-primary size-4" />
                  <b className="text-primary">راهکار رز:</b> ثبات توی عملکرد
                  همیشه ارزشمنده. تلاش کن که نوبت بیشتری بگیری و رکورد بزنی!
                </p>
              ) : data.appointments_of_this_week >
                data.appointments_of_last_week ? (
                <p className="mt-5 text-sm leading-6 text-justify">
                  <HandHeartIcon className="inline ml-1 text-primary size-4" />
                  <b className="text-primary">راهکار رز:</b> این هفته تا به
                  امروز{' '}
                  <b className="inline-block text-white text-lg mx-1 bg-green-500 px-2 rounded-md">
                    {data.appointments_of_this_week -
                      data.appointments_of_last_week}
                  </b>{' '}
                  نوبت بیشتر داشتی. اگه همین روال رو حفظ کنی، روند رشدت عالی
                  می‌مونه. می‌تونی با ارائه خدمات جدید یا پیشنهاد ویژه، همین
                  انرژی رو نگه‌داری.
                </p>
              ) : (
                <p className="mt-5 text-sm leading-6 text-justify">
                  <HandHeartIcon className="inline ml-1 text-primary size-4" />
                  <b className="text-primary">راهکار رز:</b> بیا برای جبران،
                  پیامک تخفیفکده یا پیامک وفاداری بفرست تا اون
                  <b className="inline-block text-white text-lg mx-1 bg-red-500 px-2 rounded-md">
                    {data.appointments_of_last_week -
                      data.appointments_of_this_week}
                  </b>
                  نوبت جا افتاده رو پر کنی!
                </p>
              )}
            </RoseReportCard>
            <RoseReportCard title="مشتری یعنی سرمایه" image={roseLoyalty}>
              <p className="mb-5 text-sm leading-6 text-justify">
                این مشتری‌ها بیشترین نوبت رو توی 30 روز گذشته پیشت داشتن. واقعاً
                وفادار بودن!
              </p>
              {data.loyal_customers_last_30_days.length > 0 ? (
                <>
                  {data.loyal_customers_last_30_days.map((customer, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-white p-3 shadow-sm border rounded-l-full mt-2"
                    >
                      <p className="flex-1">{customer.customer_name}</p>
                      <div className="relative">
                        <HoverTooltip label="تماس">
                          <a
                            className="relative rounded-full bg-[#AF00FA] hover:bg-[#AF00FA] size-9 flex items-center justify-center z-[2]"
                            href={`tel:${customer.customer_phone_number}`}
                          >
                            <PhoneCallIcon className="text-white size-4" />
                          </a>
                        </HoverTooltip>
                        <div className="size-14 bg-primary/20 rounded-full animate-pulse flex items-center justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1">
                          <div className="size-11 bg-primary/40 rounded-full animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <p className="mt-5 text-sm leading-6 text-justify">
                    <HandHeartIcon className="inline ml-1 text-primary size-4" />
                    <b className="text-primary">راهکار رز:</b> وقتشه ازشون
                    قدردانی کنی؛ مثلاً با یه کارت وفاداری یا تخفیف اختصاصی.
                    این‌جوری حس خاص‌بودن بیشتری می‌گیرن.
                  </p>
                </>
              ) : (
                <div className="bg-white px-2 py-1 text-gray-500 shadow-sm border rounded-md mt-3 text-center">
                  در 30 روز گذشته هیچ مشتری‌ای به عنوان وفادارترین انتخاب نشده.
                </div>
              )}
            </RoseReportCard>
            <RoseReportCard title="پیگیر مشتریات هستی؟" image={roseAbsents}>
              <p className="mb-5 text-sm leading-6 text-justify">
                این افراد قبلا کلی نوبت گرفتن ولی توی ۳۰ روز گذشته خبری ازشون
                نبوده.
              </p>
              {data.inactive_customers_this_month.length > 0 ? (
                <>
                  {data.inactive_customers_this_month.map((customer, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-white p-3 shadow-sm border rounded-l-full mt-2"
                    >
                      <p className="flex-1">{customer.customer_name}</p>
                      <div className="relative">
                        <HoverTooltip label="تماس">
                          <a
                            className="relative rounded-full bg-[#AF00FA] hover:bg-[#AF00FA] size-9 flex items-center justify-center z-[2]"
                            href={`tel:${customer.customer_phone_number}`}
                          >
                            <PhoneCallIcon className="text-white size-4" />
                          </a>
                        </HoverTooltip>
                        <div className="size-14 bg-primary/20 rounded-full animate-pulse flex items-center justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1">
                          <div className="size-11 bg-primary/40 rounded-full animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <p className="mt-5 text-sm leading-6 text-justify">
                    <HandHeartIcon className="inline ml-1 text-primary size-4" />
                    <b className="text-primary">راهکار رز:</b> یه پیام دوستانه
                    همراه با یه تخفیف کوچیک براشون بفرست تا دوباره بهت سر بزنن.
                    شاید فقط یه تلنگر کوچیک لازم باشه.
                  </p>
                </>
              ) : (
                <div className="bg-white px-2 py-1 text-gray-500 shadow-sm border rounded-md mt-3 text-center">
                  به نظر میاد همه مشتری‌های وفادارت توی 30 روز گذشته هم حاضر
                  بودن! فعلا خبری نیست.
                </div>
              )}
            </RoseReportCard>
            <RoseReportCard title="گزارش ترمیم ها" image={roseBusyDays}>
              <p className="mb-5 text-sm leading-6 text-justify">
                این گزارش ترمیم هات از امروز تا ۷ روز دیگست.
              </p>
              {!userInfo?.userAccesses[AbilityActionEnum.REPAIR_REMINDER] ? (
                <>
                  <div className="bg-white px-2 py-1 text-gray-500 shadow-sm border rounded-md mt-3 text-center">
                    این گزارش قابل مشاهده نیست! با خرید اشتراک ترمیم، میتونی به
                    این بخش دسترسی داشته باشی و از خدمات ترمیم بهره‌مند بشی.
                  </div>
                  <Link
                    to={appointmentRoutes.smsSubscription_productId.replace(
                      ':productId',
                      '6',
                    )}
                  >
                    <Button className="mt-5 mx-auto w-full">
                      <CrownIcon />
                      خرید اشتراک ترمیم
                    </Button>
                  </Link>
                </>
              ) : data.get_repair_reminders_next_7_days.length > 0 ? (
                <>
                  {data.get_repair_reminders_next_7_days.map(
                    (customer, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-white px-3 py-2 shadow-sm border rounded-l-full mt-2"
                      >
                        <div className="flex-1 space-y-0.5">
                          <p className="font-bold">{customer.customer_name}</p>
                          <p className="text-sm">
                            <DicesIcon className="size-4 inline ml-1 text-primary" />
                            <b>خدمات: </b>
                            {customer.service}
                          </p>
                          <p className="text-sm font-bold my-1">
                            <CalendarHeartIcon className="size-4 inline ml-1 text-primary" />
                            {customer.jalali_date.includes('-')
                              ? formatPersianDate(customer.jalali_date)
                              : customer.jalali_date}
                          </p>
                        </div>
                        <div className="relative ml-2">
                          <HoverTooltip label="تماس">
                            <a
                              className="relative rounded-full bg-[#AF00FA] hover:bg-[#AF00FA] size-9 flex items-center justify-center z-[2]"
                              href={`tel:${customer.customer_phone_number}`}
                            >
                              <PhoneCallIcon className="text-white size-4" />
                            </a>
                          </HoverTooltip>
                          <div className="size-14 bg-primary/20 rounded-full animate-pulse flex items-center justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1">
                            <div className="size-11 bg-primary/40 rounded-full animate-pulse"></div>
                          </div>
                        </div>
                      </div>
                    ),
                  )}
                  <p className="mt-5 text-sm leading-6 text-justify">
                    <HandHeartIcon className="inline ml-1 text-primary size-4" />
                    <b className="text-primary">راهکار رز:</b> بهشون پیامک تخفیف
                    ترمیم بده یا بهشون زنگ بزن. پیگیر مشتری ها باش...
                  </p>
                </>
              ) : (
                <div className="bg-white px-2 py-1 text-gray-500 shadow-sm border rounded-md mt-3 text-center">
                  هنوز هیچ ترمیمی توی این بازه ثبت نشده.
                </div>
              )}
            </RoseReportCard>
          </div>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default RoseAssistant;
