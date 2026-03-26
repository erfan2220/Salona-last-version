import { ErrorComponentFallback } from "@/components/ErrorComponentFallback";
import { Skeleton } from "@/components/ui/skeleton";
import textBubble from "../../assets/rose-assistant/bubble.png";
import roseIcon from "../../assets/rose-assistant/rose1.png";
import bgRose from "../../assets/rose-assistant/bgRose.png";
import roseBusyDays from "../../assets/rose-assistant/busyIcon.svg";
import roseWeeklyApts from "../../assets/rose-assistant/weeklyAppointment.svg";
import roseLoyalty from "../../assets/rose-assistant/LoyaltyCustomer.svg";
import roseAbsents from "../../assets/rose-assistant/absentCustomer.svg";
import repairReport from "../../assets/rose-assistant/repairReport.svg";
import defaultPhoto from "../../assets/profilePhoto.svg";
import { HoverTooltip } from "@/components/ui/tooltip";
import { TypeAnimation } from "react-type-animation";
import {
  CalendarHeartIcon,
  ChevronDown,
  CrownIcon,
  DicesIcon,
  HandHeartIcon,
  Mic,
  PhoneCallIcon,
  Search,
  XIcon,
} from "lucide-react";
import { formatPersianDate } from "@/utils/date-time";
import { AbilityActionEnum } from "@appointment/utils/enums";
import { Button } from "@/components/ui/button";
import { appointmentRoutes } from "@appointment/routes";
import { Link, useNavigate } from "react-router-dom";
import { useGetRoseFullReport } from "../../services/RoseAssistant";
import { useGetUserInfo } from "../../services/User";
import { Fragment, useState } from "react";

const RoseAssistant = () => {
  const { data: userInfo } = useGetUserInfo();
  const { data, isLoading, error, isError, refetch } = useGetRoseFullReport();
  const [isShowAllCustomersModal, setIsShowAllCustomersModal] = useState(false);
  const [isBusyOn, setIsBusyOn] = useState(false);
  const [isWeeklyOn, setIsWeeklyOn] = useState(false);
  const [isLoyaltyOn, setIsLoyaltyOn] = useState(false);
  const [isAbsentOn, setIsAbsentOn] = useState(false);
  const [isRepairOn, setIsRepairOn] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dialogue, setDialogue] = useState(
    "سلام مدیر قشنگم.\nرُز هستم دستیار هوشمندت🌹\nگزارش های کارمون رو برات آماده کردم."
  );
  const navigate = useNavigate();
  const busyDay1 = data?.least_busy_days_last_30_days[0];
  const busyDay2 = data?.least_busy_days_last_30_days[1];

  return (
    <div className="min-h-screen overflow-x-hidden">
      <div
        className="relative flex flex-col gap-5 items-center justify-center bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5"
        style={{ backgroundImage: `url(${bgRose})` }}
      >
        <div className="w-[380px] lg:w-[460px] flex justify-end relative mt-10">
          <img
            src={roseIcon}
            className="w-[180px] h-[300px]"
            data-aos="fade-right"
          />
          <div
            className="absolute top-2 right-1 w-60 lg:w-72 h-auto min-h-32 flex items-center justify-center"
            data-aos="fade-up"
          >
            <img src={textBubble} className="size-full" />
            <div
              className="absolute top-[46%] left-1/2 min-h-20 lg:left-1/2 -translate-y-1/2 -translate-x-1/2 w-3/4 text-sm leading-6"
              data-aos-delay="300"
            >
              <TypeAnimation
                key={dialogue}
                sequence={[dialogue]}
                cursor={false}
                wrapper="div"
                className="text-sm"
                style={{ whiteSpace: "pre-line" }}
                speed={50}
                repeat={0}
              />
            </div>
          </div>
        </div>
        <div className="w-full h-10 bg-gradient-to-t from-white to-white/0 absolute bottom-0" />
      </div>
      {/* ============================================ */}
      <div className="max-w-[768px] mx-auto p-5 space-y-3 text-justify md:text-right leading-8">
        {isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : isLoading ? (
          <div className="flex flex-col gap-2">
            {new Array(4).fill("").map((_, index) => (
              <Skeleton key={index} className="w-full h-44" />
            ))}
          </div>
        ) : data ? (
          <div className="w-full max-w-3xl mx-auto flex flex-col gap-4">
            <div
              onClick={() => {
                setIsBusyOn(!isBusyOn);
                setIsAbsentOn(false);
                setIsLoyaltyOn(false);
                setIsRepairOn(false);
                setIsWeeklyOn(false);
                setDialogue(
                  `برای روزهای خلوت تر مثل ${busyDay1} و ${busyDay2} , تخفیف ویژه تعیین کنید تا مراجعات مشتریان پخش شوند تا فشار کار در روزهای شلوغ کمتر شود`
                );
              }}
              className="flex items-center justify-between px-4 bg-white shadow-[0_1px_4px_#2D0A4829] rounded-2xl py-4 text-[] font-semibold"
            >
              <div className="flex gap-2 items-center">
                <img src={roseBusyDays} alt="roseBusyDays" />
                <h4>شلوغ‌ترین روز های 30 روز گذشته</h4>
              </div>
              <ChevronDown color="#AA00FF" />
            </div>
            {/* ============== */}
            {isBusyOn && (
              <div className="">
                <div className="mb-5 text-sm leading-6 text-justify">
                  توی روزهای{" "}
                  {data.top_days_last_30_days.map((day, index) => (
                    <Fragment key={index}>
                      <span className="bg-red-50 border-red-500 text-red-700 px-1 py-0.5 shadow-sm border-2 rounded-md text-center text-sm inline-block mx-0.5">
                        {day}
                      </span>
                      {data.top_days_last_30_days.length !== index + 1 && (
                        <span className="mx-1">و</span>
                      )}
                    </Fragment>
                  ))}{" "}
                  سرت حسابی شلوغ بوده! مشتری‌ها بیشتر ترجیح دادن در این روزها
                  نوبت بگیرن.
                </div>
                <div className="mt-5 text-sm leading-6 text-justify">
                  <HandHeartIcon className="inline ml-1 text-primary size-4" />
                  <b className="text-primary">راهکار رز:</b> برای روزهای خلوت تر
                  مثل{" "}
                  {data.least_busy_days_last_30_days.map((day, index) => (
                    <Fragment key={index}>
                      <span className="bg-green-50 border-green-500 text-green-700 px-1 py-0.5 shadow-sm border-2 rounded-md text-center text-sm inline-block mx-0.5">
                        {day}
                      </span>
                      {data.least_busy_days_last_30_days.length !==
                        index + 1 && <span className="mx-1">و</span>}
                    </Fragment>
                  ))}
                  ،تخفیف ویژه بذار تا مراجعات پخش‌تر بشن و فشارت کمتر شه.
                </div>
              </div>
            )}

            <div
              onClick={() => {
                setIsBusyOn(false);
                setIsAbsentOn(false);
                setIsLoyaltyOn(false);
                setIsRepairOn(false);
                setIsWeeklyOn(!isWeeklyOn);
                setDialogue(
                  "ثبات تو عملکرد همیشه ارزشمنده, تلاش کن نوبت بیشتری بگیری و رکورد بزنی"
                );
              }}
              className="flex flex-col px-4 bg-white shadow-[0_1px_4px_#2D0A4829] rounded-2xl py-4 text-[#2D0A48] font-semibold"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-2 items-center">
                  <img src={roseWeeklyApts} alt="roseBusyDays" />
                  <h4>میانگین نوبت های هفتگی</h4>
                </div>
                <ChevronDown color="#AA00FF" />
              </div>

              {isWeeklyOn && (
                <div className="mt-4">
                  <p className="text-sm leading-6 text-justify">
                    میانگین نوبت های این ماه:
                    <b className="inline-block text-xl translate-y-0.5 mx-1 px-2 text-[#AA00FF]">
                      {" "}
                      {data.average_weekly_appointment_last_30_days} عدد
                    </b>
                  </p>
                  <p className="text-sm leading-6 text-justify mt-1">
                    تعداد نوبت‌های هفته گذشته:
                    <b className="inline-block text-xl translate-y-0.5 mx-1 px-2 text-[#AA00FF]">
                      {" "}
                      {data.appointments_of_last_week} عدد
                    </b>
                  </p>
                  <p className="text-sm leading-6 text-justify mt-1">
                    تعداد نوبت‌های این هفته تا به امروز:
                    <b className="inline-block text-xl translate-y-0.5 mx-1 px-2 text-[#AA00FF]">
                      {" "}
                      {data.appointments_of_this_week} عدد
                    </b>
                  </p>
                  {data.appointments_of_this_week ===
                  data.appointments_of_last_week ? (
                    <p className="mt-2 text-sm leading-6 text-justify">
                      <HandHeartIcon className="inline ml-1 text-primary size-4" />
                      <b className="text-primary">راهکار رز:</b> ثبات توی عملکرد
                      همیشه ارزشمنده. تلاش کن که نوبت بیشتری بگیری و رکورد بزنی!
                    </p>
                  ) : data.appointments_of_this_week >
                    data.appointments_of_last_week ? (
                    <p className="mt-5 text-sm leading-6 text-justify">
                      <HandHeartIcon className="inline ml-1 text-primary size-4" />
                      <b className="text-primary">راهکار رز:</b> این هفته تا به
                      امروز{" "}
                      <b className="inline-block text-white text-lg mx-1 bg-green-500 px-2 rounded-md">
                        {data.appointments_of_this_week -
                          data.appointments_of_last_week}
                      </b>{" "}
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
                </div>
              )}
            </div>
            {/* ============== */}

            <div
              onClick={() => {
                setIsBusyOn(false);
                setIsAbsentOn(false);
                setIsLoyaltyOn(!isLoyaltyOn);
                setIsRepairOn(false);
                setIsWeeklyOn(false);
                setDialogue(
                  "این مشتری ها بیشترین نوبت را در این ماه داشتن و واقعا وفادار بودن !"
                );
              }}
              className="flex items-center justify-between px-4 bg-white shadow-[0_1px_4px_#2D0A4829] rounded-2xl py-4 text-[] font-semibold"
            >
              <div className="flex gap-2 items-center">
                <img src={roseLoyalty} alt="roseBusyDays" />
                <h4>وفادار‌ترین مشتری های این ماه</h4>
              </div>
              <ChevronDown color="#AA00FF" />
            </div>
            {/* ============== */}

            {isLoyaltyOn && (
              <div>
                <p className="mb-5 text-sm leading-6 text-justify">
                  این مشتری‌ها بیشترین نوبت رو توی 30 روز گذشته پیشت داشتن.
                  واقعاً وفادار بودن!
                </p>
                {data.loyal_customers_last_30_days.length > 0 ? (
                  <>
                    {data.loyal_customers_last_30_days.map(
                      (customer, index) => (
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
                      )
                    )}
                    <p className="mt-5 text-sm leading-6 text-justify">
                      <HandHeartIcon className="inline ml-1 text-primary size-4" />
                      <b className="text-primary">راهکار رز:</b> وقتشه ازشون
                      قدردانی کنی؛ مثلاً با یه کارت وفاداری یا تخفیف اختصاصی.
                      این‌جوری حس خاص‌بودن بیشتری می‌گیرن.
                    </p>
                  </>
                ) : (
                  <div className="bg-white px-2 py-1 text-gray-500 shadow-sm border rounded-md mt-3 text-center">
                    در 30 روز گذشته هیچ مشتری‌ای به عنوان وفادارترین انتخاب
                    نشده.
                  </div>
                )}
              </div>
            )}

            <div className=" px-4 bg-white shadow-[0_1px_4px_#2D0A4829] rounded-2xl py-4 text-[] font-semibold">
              <div
                onClick={() => {
                  setIsBusyOn(false);
                  setIsAbsentOn(!isAbsentOn);
                  setIsLoyaltyOn(false);
                  setIsRepairOn(false);
                  setIsWeeklyOn(false);
                  setDialogue(
                    "این افراد ماه قبلی نوبت های زیادی گرفتن اما این ماه خبری ازشون نیست"
                  );
                }}
                className="flex items-center justify-between"
              >
                <div className="flex gap-2 items-center">
                  <img src={roseAbsents} alt="roseBusyDays" />
                  <h4>مشتریان وفادار غایب</h4>
                </div>
                <ChevronDown color="#AA00FF" />
              </div>

              {isAbsentOn && (
                <div className="w-full flex flex-col mt-2">
                  <p className="mb-5 text-sm leading-6 text-justify">
                    این افراد قبلا کلی نوبت گرفتن ولی توی ۳۰ روز گذشته خبری
                    ازشون نبوده.
                  </p>
                  {data.inactive_customers_this_month.length > 0 ? (
                    <div className="w-full px-4">
                      <div className="w-full flex items-center justify-between">
                        <div className="w-4/5 relative flex items-center px-4">
                        {data.inactive_customers_this_month
                          .slice(0, 4)
                          .map((customer, index) => (
                            <div key={index} className="-mr-6">
                              <img
                                src={defaultPhoto}
                                alt="photo"
                                className="w-14 h-14 rounded-full border-2 border-white object-cover"
                              />
                              <p className="text-[1px] text-white">{customer.customer_name}</p>
                              
                            </div>
                          ))}
                      </div>
                      <div className="w-1/5 flex flex-col items-center">
                        <p className="text-[#AA00FF] text-xl font-bold">{data.inactive_customers_this_month.length}</p>
                        <p className="text-[#76558F] font-medium">نفر</p>
                      </div>
                      </div>
                      {data.inactive_customers_this_month.length > 4 && (
                        <button
                          onClick={() => setIsShowAllCustomersModal(true)}
                          className="bg-gradient-to-t mt-4 from-[#AA00FF] to-[#D37AFF] py-1 w-full rounded-full text-center text-white font-semibold"
                        >
                          دیدن همه‌ی مشتریان وفادار غایب
                        </button>
                      )}
                      <p className="mt-5 text-sm leading-6 text-justify">
                        <HandHeartIcon className="inline ml-1 text-primary size-4" />
                        <b className="text-primary">راهکار رز:</b> یه پیام
                        دوستانه همراه با یه تخفیف کوچیک براشون بفرست تا دوباره
                        بهت سر بزنن. شاید فقط یه تلنگر کوچیک لازم باشه.
                      </p>
                    </div>
                  ) : (
                    <div className="bg-white px-2 py-1 text-gray-500 shadow-sm border rounded-md mt-3 text-center">
                      به نظر میاد همه مشتری‌های وفادارت توی 30 روز گذشته هم حاضر
                      بودن! فعلا خبری نیست.
                    </div>
                  )}

                 
                  {/* مودال نمایش همه مشتریان */}
                  {isShowAllCustomersModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                      <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
                        <div className="relative flex justify-between items-center mb-4">
                          <h3 className="text-lg text-red-500 font-bold text-center mt-6 flex items-center justify-center w-full">
                            {data.inactive_customers_this_month.length} مشتری
                            وفادار غایب
                          </h3>
                          <button
                            onClick={() => setIsShowAllCustomersModal(false)}
                            className="absolute top-2 right-2 bg-[#78788029] rounded-full p-2"
                          >
                            <XIcon color="#999999" />
                          </button>
                        </div>
                        <div className="w-full flex items-center gap-2">
                          <div className="relative w-full">
                            <input
                              type="text"
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="bg-[#FCF7FF] font-normal text-sm w-full border-2 border-[#A780C3] rounded-full py-1 pr-6"
                              placeholder="جستجو"
                            />
                            <Search
                              color="#3C3C4399"
                              size={18}
                              className="absolute top-1.5 right-1.5"
                            />
                            <Mic
                              color="#3C3C4399"
                              size={18}
                              className="absolute top-1.5 left-1.5"
                            />
                          </div>
                          <button className="bg-[#FCF7FF] text-sm w-full border-2 border-[#A780C3] rounded-full py-1 text-center ">
                            ارسال پیام گروهی
                          </button>
                        </div>

                        {/* فیلتر کردن لیست بر اساس searchTerm */}
                        <div className="flex flex-col gap-4 mt-4">
                          {data.inactive_customers_this_month
                            .filter(
                              (customer) =>
                                customer.customer_name
                                  ?.toLowerCase()
                                  .includes(searchTerm.toLowerCase()) ||
                                customer.customer_phone_number?.includes(
                                  searchTerm
                                )
                            )
                            .map((customer, index) => (
                              <div
                                key={index}
                                className="flex items-center justify-between"
                              >
                                <div className="flex items-center gap-2">
                                  <img
                                    src={defaultPhoto}
                                    alt={customer.customer_name}
                                    className="w-12 h-12 rounded-full border-2 border-gray-200 object-cover"
                                  />
                                  <div className="flex flex-col items-start justify-start">
                                    <span className="text-sm text-[#00000099] text-center truncate w-full">
                                      {customer.customer_name}
                                    </span>
                                    <span className="text-sm text-center text-[#00000066] font-normal truncate w-full">
                                      {customer.customer_phone_number}
                                    </span>
                                  </div>
                                </div>
                                <div className="relative">
                                  <HoverTooltip label="تماس">
                                    <a
                                      className="relative rounded-full bg-[#FCF7FF] px-4 py-2 border-2 border-[#F7EEFF] flex items-center justify-center z-[2]"
                                      href={`tel:${customer.customer_phone_number}`}
                                    >
                                      <PhoneCallIcon className="text-[#2D0A48] size-4" />
                                    </a>
                                  </HoverTooltip>
                                </div>
                              </div>
                            ))}

                          {/* نمایش پیام وقتی نتیجه‌ای پیدا نشد */}
                          {data.inactive_customers_this_month.filter(
                            (customer) =>
                              customer.customer_name
                                ?.toLowerCase()
                                .includes(searchTerm.toLowerCase()) ||
                              customer.customer_phone_number?.includes(
                                searchTerm
                              )
                          ).length === 0 &&
                            searchTerm && (
                              <div className="text-center text-gray-500 py-4">
                                هیچ مشتری‌ای با "{searchTerm}" پیدا نشد
                              </div>
                            )}
                        </div>

                        <button
                          onClick={() => setIsShowAllCustomersModal(false)}
                          className="w-full mt-6 py-2 bg-white border-2 border-[#A780C3] text-[#76558F] font-semibold rounded-full hover:bg-[#76558F] hover:text-white transition-colors"
                        >
                          بستن
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            {/* ============== */}

            <div
              onClick={() => {
                setIsBusyOn(false);
                setIsAbsentOn(false);
                setIsLoyaltyOn(false);
                setIsRepairOn(!isRepairOn);
                setIsWeeklyOn(false);
                setDialogue(
                  "این گزارش ترمیم های شما از امروز تا 7 روز دیگر می باشد"
                );
              }}
              className="flex items-center justify-between px-4 bg-white shadow-[0_1px_4px_#2D0A4829] rounded-2xl py-4 text-[] font-semibold"
            >
              <div className="flex gap-2 items-center">
                <img src={repairReport} alt="roseBusyDays" />
                <h4>گزارش ترمیم ها</h4>
              </div>
              <ChevronDown color="#AA00FF" />
            </div>
            {/* ============== */}

            {isRepairOn && (
              <div>
                <p className="mb-5 text-sm leading-6 text-justify">
                  این گزارش ترمیم هات از امروز تا ۷ روز دیگست.
                </p>
                {!userInfo?.userAccesses[AbilityActionEnum.REPAIR_REMINDER] ? (
                  <>
                    <div className="bg-white px-2 py-1 text-gray-500 shadow-sm border rounded-md mt-3 text-center">
                      این گزارش قابل مشاهده نیست! با خرید اشتراک ترمیم، میتونی
                      به این بخش دسترسی داشته باشی و از خدمات ترمیم بهره‌مند
                      بشی.
                    </div>
                    <Link
                      to={appointmentRoutes.smsSubscription_productId.replace(
                        ":productId",
                        "6"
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
                            <p className="font-bold">
                              {customer.customer_name}
                            </p>
                            <p className="text-sm">
                              <DicesIcon className="size-4 inline ml-1 text-primary" />
                              <b>خدمات: </b>
                              {customer.service}
                            </p>
                            <p className="text-sm font-bold my-1">
                              <CalendarHeartIcon className="size-4 inline ml-1 text-primary" />
                              {customer.jalali_date.includes("-")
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
                      )
                    )}
                    <p className="mt-5 text-sm leading-6 text-justify">
                      <HandHeartIcon className="inline ml-1 text-primary size-4" />
                      <b className="text-primary">راهکار رز:</b> بهشون پیامک
                      تخفیف ترمیم بده یا بهشون زنگ بزن. پیگیر مشتری ها باش...
                    </p>
                  </>
                ) : (
                  <div className="bg-white px-2 py-1 text-gray-500 shadow-sm border rounded-md mt-3 text-center">
                    هنوز هیچ ترمیمی توی این بازه ثبت نشده.
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <></>
        )}
        <button
          onClick={() => navigate("/")}
          className="w-full rounded-full py-1.5 border-2 border-[#A780C3] bg-white mt-12 text-center text-[#76558F] font-semibold"
        >
          بستن
        </button>
      </div>
    </div>
  );
};

export default RoseAssistant;
