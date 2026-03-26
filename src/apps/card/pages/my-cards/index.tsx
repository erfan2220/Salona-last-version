import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetUserCards } from '@card/services/Card';
import CardListItem from './+components/CardListItem';
import logo from '@/assets/images/logo.png';
import { useGetUserInfo } from '@appointment/services/User';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import cardRoutes from '@card/routes';
import AdminCardInfoModal from './+components/AdminCardInfoModal';
import { ICardListItem } from '../../utils/types';
import { useState } from 'react';

const MyCards = () => {
  const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();
  const { data, isLoading, isError, error, refetch } = useGetUserCards();
  const [selectedCard, setSelectedCard] = useState<ICardListItem | null>(null);
  return (
    <div className="flex flex-col min-h-screen">
      <div className="relative w-full h-52">
        <div className="w-2/3 h-full rounded-l-full flex items-center sm:justify-center">
          <div className="relative w-full max-w-72 -top-2 -right-6 sm:right-0 scale-110">
            <DotLottieReact
              height="100%"
              width="100%"
              src="/lotties/management.lottie"
              loop
              autoplay
            />
          </div>
        </div>
        <div className="absolute flex flex-col gap-2 items-center justify-center w-1/2 h-3/5 top-0 left-0 bg-primary/20 backdrop-blur-sm rounded-r-[3rem]">
          {userInfoLoading ? (
            <>
              <Skeleton className="w-2/3 h-5" />
              <Skeleton className="w-1/3 h-5" />
            </>
          ) : (
            <>
              <p className="text-lg font-bold">{userInfo?.current_user.name}</p>
              <p className="text-xs sm:text-sm">
                شناسه مشترک: {userInfo?.current_user.user_id}
              </p>
            </>
          )}
          <img
            className="absolute -right-5 -bottom-5 bg-white size-16 rounded-full p-1.5"
            src={logo}
            data-aos="fade-in"
          />
          <Link
            to={cardRoutes.dashboard}
            className="absolute -bottom-14 left-3 rounded-full bg-white text-gray-800 border h-10 px-5 gap-2 text-sm flex items-center justify-center shadow-lg"
          >
            <ArrowRightIcon className="size-4" />
            بازگشت به داشبورد
          </Link>
        </div>
      </div>
      <div className="w-full max-w-3xl mx-auto px-5 pb-28 pt-12 md:px-0 flex flex-1">
        <Tabs
          defaultValue="artist"
          className="w-full flex-1 flex flex-col"
          dir="rtl"
        >
          <TabsList className="w-full sm:justify-start">
            <TabsTrigger value="artist" className="flex-1 sm:flex-none">
              آرایشگر
            </TabsTrigger>
            <TabsTrigger value="salon" className="flex-1 sm:flex-none">
              سالن
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="artist"
            className="flex-1 bg-primary/20 rounded-b-xl sm:rounded-tl-xl"
          >
            <div className="w-full flex flex-wrap items-center justify-center gap-5 px-3 py-6">
              {isError ? (
                <ErrorComponentFallback error={error} refetch={refetch} />
              ) : isLoading ? (
                new Array(3)
                  .fill('')
                  .map((_, index) => (
                    <Skeleton
                      key={index}
                      className="size-36 sm:size-40 md:size-44"
                    />
                  ))
              ) : data?.artist_cards && data?.artist_cards.length > 0 ? (
                data.artist_cards.map((card) => (
                  <CardListItem
                    key={card.id}
                    {...card}
                    onClick={() => setSelectedCard(card)}
                  />
                ))
              ) : (
                <p className="text-center w-full sm:w-1/2 mx-auto my-16 text-gray-500">
                  لیست کارت‌های آرایشگران برای پروفایل شما خالی میباشد.
                </p>
              )}
            </div>
          </TabsContent>
          <TabsContent
            value="salon"
            className="flex-1 bg-primary/20 rounded-b-xl sm:rounded-tl-xl"
          >
            <div className="w-full flex flex-wrap items-center justify-center gap-5 px-3 py-6">
              {isError ? (
                <ErrorComponentFallback error={error} refetch={refetch} />
              ) : isLoading ? (
                new Array(2)
                  .fill('')
                  .map((_, index) => (
                    <Skeleton
                      key={index}
                      className="size-36 sm:size-40 md:size-44"
                    />
                  ))
              ) : data?.salon_cards && data?.salon_cards.length > 0 ? (
                data.salon_cards.map((card) => (
                  <CardListItem
                    key={card.id}
                    {...card}
                    onClick={() => setSelectedCard(card)}
                  />
                ))
              ) : (
                <p className="text-center w-full sm:w-1/2 mx-auto my-16 text-gray-500">
                  لیست کارت‌های سالن‌ها برای پروفایل شما خالی میباشد.
                </p>
              )}
            </div>
          </TabsContent>
        </Tabs>
        <AdminCardInfoModal
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
        />
      </div>
    </div>
  );
};

export default MyCards;
