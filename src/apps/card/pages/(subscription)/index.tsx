import { Link } from 'react-router-dom';
import TermIcon from '@card/assets/images/icons/term.svg';
import WalletIcon from '@card/assets/images/icons/wallet.svg';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import cardRoutes from '@card/routes';
import { ArrowLeftIcon } from 'lucide-react';

const Subscription = () => {
  return (
    <div className="h-screen flex flex-col bg-[#F3F3F3]">
      <nav className="fixed top-0 w-full flex items-center justify-end z-[99] p-5 transition-all">
        <Link
          to={cardRoutes.dashboard}
          className="rounded-full bg-white text-gray-800 h-10 px-5 gap-2 text-sm flex items-center justify-center shadow-lg"
        >
          بازگشت به داشبورد
          <ArrowLeftIcon className="size-5 lg:size-6" />
        </Link>
      </nav>
      <div className="bg-primary/30 w-full h-1/2">
        <div className="flex items-center justify-center relative w-full bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat size-full rounded-br-[4rem] lg:rounded-br-[8rem]">
          <div className="w-full sm:w-3/4 md:w-1/2 max-w-xl">
            <DotLottieReact
              height="100%"
              width="100%"
              src="/lotties/subscription.lottie"
              loop
              autoplay
            />
          </div>
        </div>
      </div>
      <div
        className="flex items-center justify-center relative p-5 pb-20 flex-1 
      bg-gradient-to-bl from-primary/30 to-primary/50 rounded-tl-[4rem] lg:rounded-tl-[8rem]"
      >
        <div className="flex items-center justify-around gap-5 w-full max-w-2xl">
          <Link
            to={cardRoutes.payment}
            className="size-36 bg-white text-primary rounded-xl shadow-sm font-bold flex items-center justify-center flex-col gap-5 text-lg"
          >
            <img src={WalletIcon} className="size-16" />
            خرید اشتراک
          </Link>
          <Link
            to={cardRoutes.card_transactions}
            className="size-36 bg-white text-primary rounded-xl shadow-sm font-bold flex items-center justify-center flex-col gap-5 text-lg"
          >
            <img src={TermIcon} className="size-16" />
            تراکنش‌ها
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
