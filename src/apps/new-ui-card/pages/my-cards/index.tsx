import { ErrorComponentFallback } from "@/components/ErrorComponentFallback";
import { Skeleton } from "@/components/ui/skeleton";
import CardListItem from "./+components/CardListItem";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import cardRoutes from "@card/routes";
import AdminCardInfoModal from "./+components/AdminCardInfoModal";
import { ICardListItem } from "../../utils/types";
import { useState } from "react";
import { useGetUserInfo } from "@/apps/new-ui/services/User";
import { useGetUserCards } from "../../services/Card";
import TopNavLayout from "../../layouts/TopNavLayout";
import { Plus } from "lucide-react";
import noticeVisitCard from "../../assets/noticeVisitCard.svg";
import { useNavigate } from "react-router-dom";

const MyCards = () => {
  const navigate = useNavigate();
  const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();
  const { data, isLoading, isError, error, refetch } = useGetUserCards();
  const [selectedCard, setSelectedCard] = useState<ICardListItem | null>(null);
  return (
    <TopNavLayout>
      <div className="flex flex-col min-h-screen">
        <div className="w-full max-w-2xl items-center justify-center mx-auto ">
          <div className="relative h-[70px] justify-center items-center">
            <div className="fixed bg-white top-0 right-0 left-0 justify-center pb-4 font-vazirmatn font-medium text-[20px] leading-[24px] pt-8 text-center text-[#AA00FF] self-center">
              کارت‌های ویزیت
            </div>

            {userInfoLoading ? (
              <>
                <Skeleton className="w-full h-5 mt-20" />
                <Skeleton className="w-full h-5 mt-2" />
              </>
            ) : (
              <>
                <p className="flex items-center justify-center text-sm font-bold text-[#2D0A48] mt-20">
                  {userInfo?.current_user.name}
                </p>
                <span className="flex items-center justify-center text-sm font-bold text-[#2D0A48] mt-2">
                  شناسه مشترک: {userInfo?.current_user.user_id}
                </span>
              </>
            )}
          </div>
        </div>
        {/* ======================================= */}

        <div className="w-full max-w-3xl mx-auto pb-28 flex gap-2 flex-1">
          <Tabs
            defaultValue="artist"
            className="w-full flex-1 flex flex-col"
            dir="rtl"
          >
            <TabsList className="w-full bg-[#FCF7FF] p-3">
              <TabsTrigger
                value="artist"
                className="w-[80%] data-[state=active]:border-[1px] data-[state=active]:border-[#2D0A4829] text-[#2D0A48] bg-[#FCF7FF] rounded-none data-[state=active]:bg-white data-[state=active]:text-[#AA00FF] data-[state=active]:rounded-xl data-[state=active]:shadow-md data-[state=active]:font-bold transition-all"
              >
                کارت آرایشگر
              </TabsTrigger>

              <TabsTrigger
                value="salon"
                className="w-[80%] data-[state=active]:border-[1px] data-[state=active]:border-[#2D0A4829] text-[#2D0A48] bg-[#FCF7FF] rounded-none data-[state=active]:bg-white data-[state=active]:text-[#AA00FF] data-[state=active]:rounded-xl data-[state=active]:shadow-md data-[state=active]:font-bold transition-all"
              >
                کارت سالن
              </TabsTrigger>
            </TabsList>
            <TabsContent
              value="artist"
              className="flex-1 rounded-b-xl sm:rounded-tl-xl"
            >
              <div className="w-full flex flex-wrap items-center justify-center gap-5 px-3 py-6">
                {isError ? (
                  <ErrorComponentFallback error={error} refetch={refetch} />
                ) : isLoading ? (
                  new Array(3)
                    .fill("")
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
                  <div className="px-8 flex flex-col items-center justify-center gap-5 mt-12">
                    <img src={noticeVisitCard} alt="noticeVisitCard" />
                    <p className="text-center text-[#00000099] text-2xl">
                      تاکنون کارت ویزیت آنلاین ایجاد نکرده اید
                    </p>
                    <button
                      onClick={() => navigate("/card/card-config/artistCards")}
                      className="bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] text-center py-3 text-white font-semibold text-lg gap-2 flex items-center justify-center rounded-full w-[270px]"
                    >
                      <Plus color="white" strokeWidth={3} size={20} /> ایجاد
                      کارت ویزیت
                    </button>
                  </div>
                )}
                {data?.artist_cards && data?.artist_cards.length > 0 && (
                  <div className="fixed bottom-0 w-full max-w-3xl mx-auto flex items-center gap-4 px-4 my-8">
                    <button
                      onClick={() => navigate("/card/dashboard")}
                      className="text-lg font-semibold text-[#76558F] border-2 mb-8 border-[#A780C3] rounded-full bg-white py-2 w-full"
                    >
                      بستن
                    </button>
                  </div>
                )}
              </div>
            </TabsContent>
            <TabsContent
              value="salon"
              className="flex-1 rounded-b-xl sm:rounded-tl-xl"
            >
              <div className="w-full flex flex-wrap items-center justify-center gap-5 px-3 py-6">
                {isError ? (
                  <ErrorComponentFallback error={error} refetch={refetch} />
                ) : isLoading ? (
                  new Array(2)
                    .fill("")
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
                  <div className="px-8 flex flex-col items-center justify-center gap-5 mt-12">
                    <img src={noticeVisitCard} alt="noticeVisitCard" />
                    <p className="text-center text-[#00000099] text-2xl">
                      تاکنون کارت ویزیت آنلاین ایجاد نکرده اید
                    </p>
                    <button
                      onClick={() => navigate("/card/card-config/salonCards")}
                      className="bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] text-center py-3 text-white font-semibold text-lg gap-2 flex items-center justify-center rounded-full w-[270px]"
                    >
                      <Plus color="white" strokeWidth={3} size={20} /> ایجاد
                      کارت ویزیت
                    </button>
                  </div>
                )}
                {data?.salon_cards && data?.salon_cards.length > 0 && (
                  <div className="fixed bottom-0 w-full max-w-3xl mx-auto flex items-center gap-4 px-4 my-8">
                    <button
                      onClick={() => navigate("/card/dashboard")}
                      className="text-lg font-semibold text-[#76558F] border-2 mb-8 border-[#A780C3] rounded-full bg-white py-2 w-full"
                    >
                      بستن
                    </button>
                  </div>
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
    </TopNavLayout>
  );
};

export default MyCards;
