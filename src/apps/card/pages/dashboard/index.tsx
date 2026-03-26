import {
  NotebookPenIcon,
  PackagePlusIcon,
  UserPlusIcon,
  WalletCardsIcon,
} from 'lucide-react';
import textLogo from '@/assets/images/text-logo.png';
import { Link } from 'react-router-dom';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import cardRoutes from '@card/routes';
import { appointmentRoutes } from '@/apps/appointment/routes';

const Dashboard = () => {
  return (
    <div>
      <nav className="fixed top-0 w-full flex items-center justify-end z-[99] p-5 transition-all">
        <Link
          to={appointmentRoutes.explore}
          className="rounded-full bg-white text-gray-800 h-10 px-5 gap-2 text-sm flex items-center justify-center shadow-lg"
        >
          بازگشت به سامانه ثبت نوبت
          <NotebookPenIcon className="size-5 lg:size-6" />
        </Link>
      </nav>
      <div className="relative flex flex-col items-center gap-5 justify-end bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full pt-20 pb-6 rounded-b-[6rem]">
        <img src={textLogo} className="w-1/3 max-w-52" data-aos="fade-down" />
        <p
          className="text-2xl text-center font-bold bg-gradient-to-l from-[#E902FE] via-primary to-[#65489B] text-transparent bg-clip-text animate-gradient"
          data-aos="fade-up"
        >
          سامانه کارت ویزیت آنلاین
        </p>
      </div>
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 px-5 pt-12 pb-36 gap-8">
        <Link to={cardRoutes.demo}>
          <div className="relative bg-primary/20 rounded-2xl min-h-36 h-full flex flex-col">
            <div className="flex items-center gap-2 p-3">
              <WalletCardsIcon />
              <h2 className="font-bold text-base md:text-lg">
                دمو کارت ویزیت ها
              </h2>
            </div>
            <div className="w-1/2 md:w-3/5 flex flex-col p-5 pt-0 gap-2">
              <p className="leading-7 text-sm">
                با مشاهده دمو کارت ویزیت ها در این بخش میتوانید طراحی مطابق با
                سلیقه خود را پیدا کنید.
              </p>
            </div>
            <div className="absolute end-0 w-1/2 max-w-44 top-1/2 -translate-y-1/2">
              <DotLottieReact
                height="100%"
                width="100%"
                src="/lotties/demos.lottie"
                loop
                autoplay
              />
            </div>
          </div>
        </Link>
        <Link to={cardRoutes.card_config_salon}>
          <div className="relative bg-primary/20 rounded-2xl min-h-36 h-full flex flex-col items-end md:items-start">
            <div className="flex items-center gap-2 p-3 md:w-3/5">
              <PackagePlusIcon />
              <h2 className="font-bold text-base md:text-lg whitespace-nowrap">
                ساخت کارت ویژه سالن‌ها
              </h2>
            </div>
            <div className="w-1/2 md:w-3/5 flex flex-col p-5 pt-0 gap-2">
              <p className="leading-7 text-sm">
                برای سالن خود یک کارت بسازید و آن را به همه معرفی کنید.
              </p>
            </div>
            <div className="absolute start-0 md:start-[unset] md:end-0 w-1/2 max-w-48 top-1/2 -translate-y-1/2">
              <DotLottieReact
                height="100%"
                width="100%"
                src="/lotties/salona.lottie"
                loop
                autoplay
              />
            </div>
          </div>
        </Link>
        <Link to={cardRoutes.card_config_artist}>
          <div className="relative bg-primary/20 rounded-2xl min-h-36 h-full flex flex-col">
            <div className="flex items-center gap-2 p-3">
              <UserPlusIcon />
              <h2 className="font-bold text-base md:text-lg">
                ساخت کارت ویژه آرایشگران
              </h2>
            </div>
            <div className="w-1/2 md:w-3/5 flex flex-col p-5 pt-0 gap-2">
              <p className="leading-7 text-sm">
                با ساخت یک کارت ویزیت حرفه‌ای و جذاب، نظر مشتریان خود را جلب
                کنید.
              </p>
            </div>
            <div className="absolute end-0 w-1/2 max-w-48 top-1/2 -translate-y-1/2">
              <DotLottieReact
                height="100%"
                width="100%"
                src="/lotties/artist.lottie"
                loop
                autoplay
              />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
