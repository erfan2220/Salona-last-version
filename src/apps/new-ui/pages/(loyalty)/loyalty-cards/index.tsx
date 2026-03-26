import { useState } from "react";
import { ErrorComponentFallback } from "@/components/ErrorComponentFallback";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useDeleteLoyaltyCard,
  useGetAllLoyaltyCards,
  useGetSearchedLoyaltyCards,
} from "@appointment/services/LoyaltyCard";
import { CreditCardIcon } from "lucide-react";
import { Alert } from "@/components/ui/alert-dialog";
import { useNavigate } from "react-router-dom";
import { appointmentRoutes } from "@appointment/routes";
import toast from "react-hot-toast";
import { Pagination } from "@/components/ui/pagination";
import LoyaltyCardListItem from "./+components/LoyaltyCardListItem";
import { Accordion } from "@/components/ui/accordion";
import searchIcon from "../../../assets/appointment/Search.svg";
import microphoneIcon from "../../../assets/appointment/microphone.svg";
import { Share2, X } from "lucide-react";
import status from "../../../assets/appointment/status.svg";
import avatar from "../../../assets/appointment/avatar.svg";
import cosmetic from "../../../assets/cosmetic.png";
import { ChevronDown, ChevronUp } from "lucide-react";

const LoyaltyCards = () => {
  const [searchKey, setSearchKey] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  // ============================================
  // ================ READ ======================
  // ============================================
  const { data, isLoading, isError, error, refetch } = useGetAllLoyaltyCards();
  const {
    data: searchedLoyaltyCards,
    isLoading: searchedLoyaltyCardsLoading,
    isError: searchedLoyaltyCardsIsError,
    error: searchedLoyaltyCardsError,
    refetch: searchedLoyaltyCardsRefetch,
  } = useGetSearchedLoyaltyCards(searchKey);
  // ============================================
  // ================ DELETE ====================
  // ============================================
  const { mutate: deleteLoyaltyCard, isPending: deleteLoyaltyCardPending } =
    useDeleteLoyaltyCard();
  const deleteLoyaltyCardHandler = (loyaltyCardId: number) => {
    Alert.fire({
      text: "آیا از حذف این کارت وفاداری اطمینان دارید؟",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "بله",
      cancelButtonText: "خیر",
    }).then((result) => {
      if (result.isConfirmed) deleteLoyaltyCard(loyaltyCardId);
    });
  };
  // ============================================
  const shareLinkHandler = (link: string) => {
    if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) {
      navigator
        .share({
          title: "کارت وفاداری",
          text: `🌟به جمع مشتریان وفادار ما بپیوندید!🌟
برای قدردانی از شما، یه کارت وفاداری ویژه آماده کردیم! با استفاده از این کارت، می‌تونی از تخفیف‌ها و جوایز ویژه بهره‌مند بشی.
برای مشاهده کارت وفاداری، روی لینک زیر کلیک کن 👇
${link}`,
        })
        .catch((error) => {
          alert("خطا در اشتراک گذاری اطلاعات. لطفا مجددا تلاش نمایید");
          console.error("Error sharing:", error);
        });
    } else {
      navigator.clipboard
        .writeText(link)
        .then(() => {
          toast.success("لینک با موفقیت کپی شد");
        })
        .catch((error) => {
          toast.error("خطا در کپی کردن لینک. لطفا مجددا تلاش نمایید");
          console.error("Error copying text:", error);
        });
    }
  };
  // ============================================

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto">
        {/* ================= */}
        <div className="fixed bg-white z-[5] top-0 mx-auto w-full max-w-3xl px-4">
          <p className="text-center text-[#AA00FF] text-lg font-semibold my-8">
            کارت وفاداری
          </p>
          <div className="relative w-full mb-4">
            <img
              src={searchIcon}
              alt="search icon"
              className="w-[22px] h-[22px] absolute right-2 top-2"
            />
            <img
              src={microphoneIcon}
              alt="microphone icon"
              className="w-[22px] h-[22px] absolute left-2 top-2"
            />
            <input
              type="text"
              placeholder="جستجو"
              className="w-full bg-[#7878801F] py-2 rounded-full px-10 outline-none"
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
            />
          </div>
        </div>

        {/* ============================ */}
      </div>
      <div className="max-w-3xl mx-auto p-5 mt-40 space-y-3 text-justify md:text-right leading-8">
        <div className="border-2 border-[#0000001A] shadow-md rounded-3xl p-4">
          <div className="flex items-center justify-between ">
            <X />
            <p>کارت وفاداری</p>
            <Share2 />
          </div>
          <div className="flex items-center justify-between my-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={avatar}
                  alt="avatar"
                  className="w-[50px] h-[50px] rounded-full"
                />
                <img
                  src={status}
                  alt="status"
                  className="absolute top-9 -right-2"
                />
              </div>

              {/* ============== */}
              <div className="flex flex-col">
                <p className="text-sm font-semibold text-[#000000E5]">
                  پریسا آذری
                </p>
                <p className="text-sm text-[#000000E5]">09122222222</p>
              </div>
            </div>

            <div>
              <img src={cosmetic} alt="cosmetic" className="w-12 h-12" />
            </div>
          </div>
          {/* =============================================== */}
          <div className="w-full flex items-center justify-between">
            <div className="w-2/3 rounded-full border-2 border-[#A780C3] bg-[#FCF7FF] py-1.5 text-center font-semibold text-[#2D0A48] text-sm">
              تغییر نوبت‌ها
            </div>
            {isOpen ? (
              <div
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2"
              >
                کمتر
                <ChevronUp size={16} color="#AA00FF" />
              </div>
            ) : (
              <div
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2"
              >
                بیشتر
                <ChevronDown size={16} color="#AA00FF" />
              </div>
            )}
          </div>
          {/* =========================================== */}
          {isOpen && (
            <div className="my-4 flex flex-col">
              <div className="flex items-center py-2 justify-between bg-[#FCF7FF] text-[#000000E5] font-medium text-sm  ">
                <p>جایزه</p>
                <p>اصلاح رایگان</p>
              </div>

              <div className="flex items-center py-2 justify-between bg-white text-[#000000E5] font-medium text-sm  ">
                <p>پیش‌بینی تعداد حضور:</p>
                <p>3</p>
              </div>
              <div className="flex items-center py-2 justify-between bg-[#FCF7FF] text-[#000000E5] font-medium text-sm  ">
                <p>هدیه اولیه:</p>
                <p>2</p>
              </div>

              <div className="flex items-center py-2 justify-between bg-white text-[#000000E5] font-medium text-sm  ">
                <p>تاریخ ایجاد:</p>
                <p>25 مرداد 1404</p>
              </div>

<div className="flex flex-col gap-2 py-2 bg-[#FCF7FF] text-[#000000E5] text-sm  ">
                <p className="font-medium">توضیحات اضافه:</p>
                <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای </p>
              </div>

            </div>
          )}
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-5 mt-8 space-y-3 text-justify md:text-right leading-8">
        {/* <CustomerSearch setSearchKey={setSearchKey} /> */}
        {searchKey ? (
          <>
            <p className="text-sm">
              نتایج جست‌وجو برای: <b>{searchKey}</b>
            </p>
            <br />
            {searchedLoyaltyCardsIsError ? (
              <ErrorComponentFallback
                error={searchedLoyaltyCardsError}
                refetch={searchedLoyaltyCardsRefetch}
              />
            ) : searchedLoyaltyCardsLoading ? (
              <div className="flex flex-col gap-2">
                {new Array(10).fill("").map((_, index) => (
                  <Skeleton key={index} className="w-full h-20" />
                ))}
              </div>
            ) : searchedLoyaltyCards?.loyalty_cards &&
              searchedLoyaltyCards.loyalty_cards.length > 0 ? (
              <Accordion
                className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6"
                type="single"
                collapsible
              >
                {searchedLoyaltyCards.loyalty_cards.map(
                  (loyaltyCard, index) => (
                    <LoyaltyCardListItem
                      key={index}
                      data={loyaltyCard}
                      deleteLoyaltyCardHandler={deleteLoyaltyCardHandler}
                      deletePending={deleteLoyaltyCardPending}
                      shareLinkHandler={shareLinkHandler}
                    />
                  )
                )}
              </Accordion>
            ) : (
              <div className="text-center flex items-center justify-center flex-col py-5 gap-2">
                <CreditCardIcon className="size-24 text-gray-300" />
                <p className="text-gray-500">
                  کارت وفاداری همراه با مشخصات مشتری مورد نظر با کلید جست‌وجو
                  شده یافت نشد!
                </p>
              </div>
            )}
          </>
        ) : isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : isLoading ? (
          <div className="flex flex-col gap-2">
            {new Array(10).fill("").map((_, index) => (
              <Skeleton key={index} className="w-full h-20" />
            ))}
          </div>
        ) : data?.loyalty_cards && data.loyalty_cards.length > 0 ? (
          <Accordion
            className="w-full max-w-5xl mx-auto pt-6 grid grid-cols-1 md:grid-cols-2 gap-8"
            type="single"
            collapsible
          >
            {data.loyalty_cards.map((loyaltyCard, index) => (
              <LoyaltyCardListItem
                key={index}
                data={loyaltyCard}
                deleteLoyaltyCardHandler={deleteLoyaltyCardHandler}
                deletePending={deleteLoyaltyCardPending}
                shareLinkHandler={shareLinkHandler}
              />
            ))}
            <Pagination totalCount={data.total} pageSize={data.per_page} />
          </Accordion>
        ) : (
          <div className="text-center flex items-center justify-center flex-col py-5 gap-2">
            <CreditCardIcon className="size-24 text-gray-300" />
            <p className="text-gray-500">لیست کارت های وفاداری خالی میباشد.</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-4 fixed bottom-4 left-0 right-0 mx-auto w-full max-w-3xl px-4">
        <button
          onClick={() => navigate(appointmentRoutes.explore)}
          className="w-1/2 border-2 border-[#A780C3] bg-white text-[#A780C3] font-semibold text-base rounded-full h-14"
        >
          بستن
        </button>
        <button
          onClick={() => navigate(appointmentRoutes.loyaltyCards_config)}
          className="w-1/2 bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-white font-semibold text-base rounded-full h-14"
        >
          ایجاد کارت وفاداری
        </button>
      </div>
    </div>
  );
};

export default LoyaltyCards;
