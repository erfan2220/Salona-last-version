import { useMemo, useState } from 'react';
import './explore.css';
import { BeatLoader } from 'react-spinners';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { appointmentRoutes } from '@appointment/routes';
import cardRoutes from '@card/routes';
import { useGetUserInfo } from '@appointment/services/User';
import { useGetUnConfirmedReservedAppointmentsCount } from '@appointment/services/ReservedAppointment';
// import { AbilityActionEnum } from '@appointment/utils/enums';
import AdsModal from '@appointment/components/AdsModal';
import SearchInExplore from './+components/SearchInExplore';
import ExploreCard from './+components/ExploreCard';
import textLogo from '@/assets/images/text-logo.png';
import supportVector from '@appointment/assets/images/support.svg';
import takhfifkadeVector from '@appointment/assets/images/takhfifkade.svg';
import repairVector from '@appointment/assets/images/repair-vector.svg';
import giftCardVector from '@appointment/assets/images/gift-card.svg';
import loyaltyVector from '@appointment/assets/images/loyalty.svg';
import chatVector from '@appointment/assets/images/chat.svg';
import supportCenterVector from '@appointment/assets/images/support-center.svg';
import { AbilityActionEnum } from '@appointment/utils/enums';
import summaryIcon from '@appointment/assets/images/explore-icons/summary.svg';
import loyaltyIcon from '@appointment/assets/images/explore-icons/loyalty.svg';
import reportIcon from '@appointment/assets/images/explore-icons/report.svg';
import discountIcon from '@appointment/assets/images/explore-icons/discount.svg';
import appointmentsIcon from '@appointment/assets/images/explore-icons/appointments.svg';
import shopIcon from '@appointment/assets/images/explore-icons/shop.svg';
import surveyIcon from '@appointment/assets/images/explore-icons/survey.svg';
import reservedAppointmentIcon from '@appointment/assets/images/explore-icons/reservedAppointment.svg';
import customersIcon from '@appointment/assets/images/explore-icons/customers.svg';
import VisitCardIcon from '@appointment/assets/images/explore-icons/visitCard.svg';
import submitAppointmentIcon from '@appointment/assets/images/explore-icons/submitAppointment.svg';
import accountingIcon from '@appointment/assets/images/explore-icons/accounting.svg';
import personelNetworkIcon from '@appointment/assets/images/explore-icons/personel-network.svg';
import gemIcon from '@appointment/assets/images/explore-icons/gem.png';
import customerSupportIcon from '@appointment/assets/images/explore-icons/customer-support.svg';
import roseIcon from '@appointment/assets/images/explore-icons/rose.png';
import musicIcon from '@appointment/assets/images/explore-icons/music.svg';
import userFolderVector from '@appointment/assets/images/explore-icons/user-folder.svg';
import academyIcon from '@appointment/assets/images/explore-icons/academy.svg';
import useFirebaseNotifier from '@appointment/hooks/useFirebaseNotifier';

const Explore = () =>
{

  useFirebaseNotifier();
  const { data: unConfirmedReservedAppointmentsCount } =
    useGetUnConfirmedReservedAppointmentsCount();
  const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();
  const [searchKey, setSearchKey] = useState('');
  const exploreCardsData = useMemo(
    () =>
      [
        {
          label: 'نوبت‌های یک ماه در یک نگاه',
          icon: <img src={appointmentsIcon} className="size-14" />,
          link: appointmentRoutes.appointments,
        },
        {
          label: 'ثبت نوبت',
          icon: <img src={submitAppointmentIcon} className="size-14" />,
          link: appointmentRoutes.appointments_config,
          isBold: true,
          tooltip: 'ویژه',
        },
        {
          label: 'نوبت‌های رزرو شده',
          icon: <img src={reservedAppointmentIcon} className="size-14" />,
          link: appointmentRoutes.reservedAppointments,
          counter: unConfirmedReservedAppointmentsCount,
        },
        {
          label: 'وفاداری',
          icon: <img src={loyaltyIcon} className="size-14" />,
          drawerItems: [
            {
              label: 'ارسال پیامک وفاداری',
              icon: <img src={supportVector} />,
              link: appointmentRoutes.sendLoyaltySMS,
            },
            {
              label: 'کارت وفاداری',
              icon: <img src={loyaltyVector} />,
              link: appointmentRoutes.loyaltyCards,
            },
            {
              label: 'کارت هدیه',
              icon: <img src={giftCardVector} />,
              link: appointmentRoutes.shareGiftCards,
            },
          ],
          isLock: !userInfo?.userAccesses[AbilityActionEnum.LOYALTY_SERVICE],
          lockedLink: appointmentRoutes.smsSubscription_productId.replace(
            ':productId',
            '8',
          ),
        },
        {
          label: 'دستیار هوشمند رُز',
          icon: <img src={roseIcon} className="size-[70px]" />,
          link: appointmentRoutes.roseAssistant,
          isBold: true,
          tooltip: 'ویژه',
        },
        {
          label: 'تخفیف‌کده',
          icon: <img src={discountIcon} className="size-14" />,
          drawerItems: [
            {
              label: ' ارسال پیامک تخفیف گروهی',
              icon: <img src={takhfifkadeVector} />,
              link: appointmentRoutes.groupDiscount,
            },
            {
              label: 'ارسال پیامک تخفیف ترمیم',
              icon: <img src={repairVector} />,
              link: `${appointmentRoutes.report}#repairs`,
              isLock:
                !userInfo?.userAccesses[AbilityActionEnum.REPAIR_REMINDER],
              lockedLink: appointmentRoutes.smsSubscription_productId.replace(
                ':productId',
                '6',
              ),
            },
          ],
        },
        {
          label: 'گزارش‌ها',
          icon: <img src={reportIcon} className="size-14" />,
          link: appointmentRoutes.report,
        },
        {
          label: 'کارت ویزیت',
          icon: <img src={VisitCardIcon} className="size-14" />,
          link: cardRoutes.dashboard,
          isBold: true,
          tooltip: 'ویژه',
        },
        {
          label: 'پشتیبانی',
          icon: <img src={customerSupportIcon} className="size-14" />,
          drawerItems: [
            {
              label: 'تیکت ثبت کنید',
              icon: <img src={chatVector} />,
              link: appointmentRoutes.support_tickets,
            },
            {
              label: 'تماس بگیرید',
              icon: <img src={supportCenterVector} />,
              link: 'tel:08691009185',
              isBold: true,
              tooltip: 'ویژه',
            },
            // {
            //   label: 'پرسش های متداول',
            //   icon: <img src={supportVector} />,
            //   link: appointmentRoutes.support,
            // },
          ],
          isBold: true,
        },
        {
          label: 'خرید اشتراک',
          icon: <img src={shopIcon} className="size-14" />,
          link: appointmentRoutes.smsSubscription,
        },
        {
          label: 'نظرسنجی',
          icon: <img src={surveyIcon} className="size-14" />,
          link: appointmentRoutes.surveyForms,
          isLock: !userInfo?.userAccesses[AbilityActionEnum.SURVEY_SERVICE],
          lockedLink: appointmentRoutes.smsSubscription_productId.replace(
            ':productId',
            '9',
          ),
        },
        {
          label: 'حسابداری',
          icon: <img src={accountingIcon} className="size-14" />,
          link: appointmentRoutes.accounting,
          isLock: !userInfo?.userAccesses[AbilityActionEnum.ACCOUNTANT_SERVICE],
          lockedLink: appointmentRoutes.smsSubscription_productId.replace(
            ':productId',
            '10',
          ),
        },
        {
          label: 'خلاصه عملکرد',
          icon: <img src={summaryIcon} className="size-14" />,
          link: appointmentRoutes.appointmentHistory,
        },
        {
          label: 'پرسنل',
          icon: <img src={personelNetworkIcon} className="size-14" />,
          link: appointmentRoutes.personel,
          tooltip: 'جدید',
        },
        {
          label: 'برنده شو',
          icon: <img src={gemIcon} className="size-14" />,
          link: appointmentRoutes.prizes,
          tooltip: 'جدید',
        },
        // {
        //   label: 'اشتراک سالیانه ترمیم',
        //   icon: <img src={loveCareVector} className="size-14" />,
        //   link: userInfo?.userAccesses[AbilityActionEnum.REPAIR_REMINDER]
        //     ? appointmentRoutes.appointments_config
        //     : `${appointmentRoutes.smsSubscription}/6`,
        //   isLock: !userInfo?.userAccesses[AbilityActionEnum.REPAIR_REMINDER],
        // },
        {
          label: 'باشگاه مشتریان',
          icon: <img src={customersIcon} className="size-14" />,
          link: appointmentRoutes.customers,
        },
        {
          label: 'پرونده مشتریان',
          icon: <img src={userFolderVector} className="size-14" />,
          link: appointmentRoutes.customerFiles,
        },
        {
          label: 'موزیک',
          icon: <img src={musicIcon} className="size-14" />,
          link: appointmentRoutes.playLists,
        },
        {
          label: 'آکادمی',
          icon: <img src={academyIcon} className="size-14" />,
          link: appointmentRoutes.academy,
        },

      ].filter((card) => card.label.includes(searchKey)),
    [userInfo, unConfirmedReservedAppointmentsCount, searchKey],
  );

  return (
    <div className="explore-page-wrapper min-h-[100dvh] flex flex-col">
      <AdsModal />
      <div className="absolute flex items-center justify-center top-0 left-0 z-[100] pl-5 py-5 gap-2 lg:gap-3">
        <SearchInExplore value={searchKey} onChange={setSearchKey} />
      </div>
      <div className="relative min-h-36 h-md:min-h-48 flex items-center pt-2 pb-12 justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full rounded-br-[4rem] lg:rounded-br-[8rem]">
        <img src={textLogo} className="w-1/3 max-w-52" data-aos="fade-down" />
      </div>
      <div className="h-fit w-4/5 md:w-2/5 max-w-[768px] ms-auto -mt-14 py-3 md:py-5 relative bg-gradient-to-bl from-secondary to-primary text-white rounded-[5rem] rounded-bl-none grid place-items-center">
        <div className="flex flex-col items-center justify-center gap-2">
          <p className="text-center mb-2" data-aos="fade-down">
            تعداد پیامک های باقی‌مانده
          </p>
          <p
            className="text-center text-4xl md:text-5xl font-extrabold"
            data-aos="fade-down"
          >
            {userInfoLoading ? (
              <BeatLoader color="white" />
            ) : (
              userInfo?.current_user?.sms_balance ?? 0
            )}
          </p>
          <p
            className="w-fit text-center text-xl md:text-3xl bg-white text-black font-bold rounded-full pb-1 pt-2 px-5"
            data-aos="fade-down"
          >
            SMS
          </p>
        </div>
      </div>
      <div className="relative bg-white w-full ms-auto min-h-16 rounded-tl-[6rem] before:absolute before:w-1/2 before:h-full before:top-0 before:end-0 before:-z-[1] before:bg-primary" />
      <div className="w-full relative p-2 flex-1 -mt-12 h-md:-mt-7 overflow-hidden">
        <div className="grid grid-cols-3 md:grid-cols-4 gap-y-2 max-w-3xl mx-auto">
          {exploreCardsData.length > 0 ? (
            exploreCardsData.map((card, cardIndex) => (
              <ExploreCard key={cardIndex} index={cardIndex} {...card} />
            ))
          ) : searchKey ? (
            <div className="col-span-full text-center flex items-center justify-center flex-col">
              <div className="w-full max-w-[300px]">
                <DotLottieReact
                  height="100%"
                  width="100%"
                  src="/lotties/empty-transaction.lottie"
                  loop
                  autoplay
                />
              </div>
              <p className="text-lg">
                نتیجه‌ای برای کلید جست‌وجو شده یافت نشد.
              </p>
            </div>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
};

export default Explore;
