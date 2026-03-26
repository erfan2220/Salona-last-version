import { useEffect, useState } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PrizesList from './+components/PrizesList';
import ReceivedDiamonds from './+components/ReceivedDiamonds';
import UsedDiamonds from './+components/UsedDiamonds';
import { useGetUserInfo } from '@appointment/services/User';
import { BeatLoader } from 'react-spinners';
import ScoreOpportunitiesModal from './+components/ScoreOpportunitiesModal';
import { Button } from '@/components/ui/button';
import { ShieldQuestionIcon } from 'lucide-react';

const Prizes = () => {
  const {
    data: userInfo,
    isLoading: userInfoLoading,
    refetch: refetchUserInfo,
  } = useGetUserInfo();
  const [showOpportunitiesModal, setShowOpportunitiesModal] = useState(false);
  useEffect(() => {
    // بعد از یه سری مراحل که همه به صورت داینامیک اتفاق میفته
    // تعداد الماس ها کم یا زیاد میشن
    // بنابراین توی هر بار لود این صفحه پروفایل رو دوباره کال میکنیم
    // که مطمئن بشیم تعداد الماس ها حتما بروزرسانی شده
    refetchUserInfo();
  }, []);

  return (
    <div className="min-h-screen">
      <div className="relative flex flex-col gap-5 items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-36 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          برنده شو
        </p>
      </div>
      <div className="relative -mt-10 mb-5 w-fit flex flex-col md:flex-row items-center bg-white md:gap-10 mx-auto p-5 pt-3 md:px-10 rounded-xl shadow-xl border border-sky-200 shadow-sky-200 overflow-hidden">
        <div className="w-60 -mt-10 -mb-4">
          <DotLottieReact
            height="100%"
            width="100%"
            src="/lotties/gem.lottie"
            loop
            autoplay
            speed={1}
          />
        </div>
        <div className="text-center space-y-3">
          <p className="text-xl font-bold text-sky-500">الماس‌های من</p>
          <p className="text-4xl font-extrabold text-sky-400">
            {userInfoLoading ? (
              <BeatLoader />
            ) : (
              userInfo?.current_user.score || 0
            )}
          </p>
          <Button
            onClick={() => setShowOpportunitiesModal(true)}
            size="sm"
            variant="outline"
            className="border-sky-400 text-sky-500"
          >
            <ShieldQuestionIcon />
            فرصت‌های دریافت الماس
          </Button>
        </div>
      </div>
      <div className="max-w-[768px] mx-auto px-3 py-5 md:px-5 space-y-5 text-justify md:text-right leading-8">
        <ScoreOpportunitiesModal
          isOpen={showOpportunitiesModal}
          onClose={() => setShowOpportunitiesModal(false)}
        />
        <Tabs
          dir="rtl"
          className="w-full flex-1 flex flex-col z-10"
          defaultValue="prizes"
        >
          <TabsList className="w-full gap-2">
            <TabsTrigger
              value="prizes"
              className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
            >
              جوایز
            </TabsTrigger>
            <TabsTrigger
              value="usedDiamonds"
              className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
            >
              تبدیل شده‌ها
            </TabsTrigger>
            <TabsTrigger
              value="receivedDiamonds"
              className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
            >
              دریافت شده‌ها
            </TabsTrigger>
          </TabsList>
          <TabsContent value="prizes" className="flex-1 py-5">
            <PrizesList />
          </TabsContent>
          <TabsContent value="usedDiamonds" className="flex-1 py-5">
            <UsedDiamonds />
          </TabsContent>
          <TabsContent value="receivedDiamonds" className="flex-1 py-5">
            <ReceivedDiamonds />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Prizes;
