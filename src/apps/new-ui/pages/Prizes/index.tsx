import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PrizesList from "./+components/PrizesList";
import ReceivedDiamonds from "./+components/ReceivedDiamonds";
import UsedDiamonds from "./+components/UsedDiamonds";
import { BeatLoader } from "react-spinners";
import ScoreOpportunitiesModal from "./+components/ScoreOpportunitiesModal";
import { useGetUserInfo } from "../../services/User";
import bgSky from "./../../assets/prizes/bgPrize.jpg";
import diamondBox from "../../assets/prizes/diamondBox.png";
import diamondIcon from "../../assets/prizes/diamondIcon.svg";

const PrizesPage = () => {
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
    <div className="min-h-screen max-w-2xl items-center justify-center mx-auto mb-36">
      <div className="relative flex flex-col s:items-center s:justify-center bg-center lg:bg-right bg-no-repeat w-full min-h-36 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <img src={bgSky} alt="bgSky" />
        <div className="w-full absolute flex flex-col justify-between  items-center">
          <p className=" text-2xl font-bold text-white " data-aos="fade-up">
            برنده شو
          </p>
          <div className="flex gap-2 s:gap-8 justify-between items-center">
            <div className="text-center space-y-3">
              <p className="text-6xl font-extrabold text-white [text-shadow:3px_3px_0_#0ea5e9,-3px_3px_0_#0ea5e9,3px_-3px_0_#0ea5e9,-3px_-3px_0_#0ea5e9,3px_0_0_#0ea5e9,-3px_0_0_#0ea5e9,0_3px_0_#0ea5e9,0_-3px_0_#0ea5e9]">
                {userInfoLoading ? (
                  <BeatLoader />
                ) : (
                  userInfo?.current_user.score || 0
                )}
              </p>
              <p className="text-2xl font-extrabold text-sky-500 [text-shadow:3px_3px_0_#fff,-3px_3px_0_#fff,3px_-3px_0_#fff,-3px_-3px_0_#fff,3px_0_0_#fff,-3px_0_0_#fff,0_3px_0_#fff,0_-3px_0_#fff]">
                الماس‌ من
              </p>
            </div>
            <img
              src={diamondBox}
              alt="diamondBox"
              className="w-[40vw] h-auto max-w-[280px]"
            />
          </div>
        </div>
        <button
          onClick={() => setShowOpportunitiesModal(true)}
          className="absolute left-4 right-4 bottom-2 text-white h-14 flex items-center justify-center gap-4 text-center bg-gradient-to-t from-[#009BCF] to-[#22C8FF] rounded-full drop-shadow-[0_2px_8px_#14B5EA80]"
        >
          <img src={diamondIcon} alt="diamondIcon" />
          <p> دریافت الماس بیشتر</p>
        </button>

        {/* ========================== */}
      </div>

      <div className="max-w-[768px] mx-auto px-3 py-5 md:px-5  text-justify md:text-right leading-8">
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
              className="flex-1 sm:flex-none text-base bg-white data-[state=active]:bg-white  text-[#2F3A3D] data-[state=active]:text-[#06ACE3] data-[state=active]:border-b-4 data-[state=active]:border-b-[#06ACE3]"
            >
              جوایز
            </TabsTrigger>
            <TabsTrigger
              value="usedDiamonds"
              className="flex-1 sm:flex-none text-base bg-white data-[state=active]:bg-white  text-[#2F3A3D] data-[state=active]:text-[#06ACE3] data-[state=active]:border-b-4 data-[state=active]:border-b-[#06ACE3]"
            >
              تبدیل شده‌ها
            </TabsTrigger>
            <TabsTrigger
              value="receivedDiamonds"
              className="flex-1 sm:flex-none text-base bg-white data-[state=active]:bg-white  text-[#2F3A3D] data-[state=active]:text-[#06ACE3] data-[state=active]:border-b-4 data-[state=active]:border-b-[#06ACE3]"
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

export default PrizesPage;
