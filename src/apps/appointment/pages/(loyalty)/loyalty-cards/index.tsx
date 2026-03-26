import { useState } from 'react';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import {
  useDeleteLoyaltyCard,
  useGetAllLoyaltyCards,
  useGetSearchedLoyaltyCards,
} from '@appointment/services/LoyaltyCard';
import { CreditCardIcon, PlusIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/alert-dialog';
import { Link } from 'react-router-dom';
import { appointmentRoutes } from '@appointment/routes';
import toast from 'react-hot-toast';
import { Pagination } from '@/components/ui/pagination';
import CustomerSearch from '@appointment/components/CustomerSearch';
import LoyaltyCardListItem from './+components/LoyaltyCardListItem';
import { Accordion } from '@/components/ui/accordion';
import loyaltyVector from '@appointment/assets/images/loyalty.svg';

const LoyaltyCards = () => {
  const [searchKey, setSearchKey] = useState('');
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
      text: 'آیا از حذف این کارت وفاداری اطمینان دارید؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed) deleteLoyaltyCard(loyaltyCardId);
    });
  };
  // ============================================
  const shareLinkHandler = (link: string) => {
    if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) {
      navigator
        .share({
          title: 'کارت وفاداری',
          text: `🌟به جمع مشتریان وفادار ما بپیوندید!🌟
برای قدردانی از شما، یه کارت وفاداری ویژه آماده کردیم! با استفاده از این کارت، می‌تونی از تخفیف‌ها و جوایز ویژه بهره‌مند بشی.
برای مشاهده کارت وفاداری، روی لینک زیر کلیک کن 👇
${link}`,
        })
        .catch((error) => {
          alert('خطا در اشتراک گذاری اطلاعات. لطفا مجددا تلاش نمایید');
          console.error('Error sharing:', error);
        });
    } else {
      navigator.clipboard
        .writeText(link)
        .then(() => {
          toast.success('لینک با موفقیت کپی شد');
        })
        .catch((error) => {
          toast.error('خطا در کپی کردن لینک. لطفا مجددا تلاش نمایید');
          console.error('Error copying text:', error);
        });
    }
  };
  // ============================================

  return (
    <div className="min-h-screen">
      <div className="relative flex flex-col gap-5 items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          کارت وفاداری
        </p>
      </div>
      <img
        src={loyaltyVector}
        className="w-40 lg:w-48 h-auto mx-auto -translate-y-16 -mb-16 min-h-28"
      />
      <div className="max-w-[768px] mx-auto p-5 space-y-3 text-justify md:text-right leading-8">
        <div className="flex items-center justify-end">
          <Link to={appointmentRoutes.loyaltyCards_config}>
            <Button>
              کارت وفاداری جدید <PlusIcon />
            </Button>
          </Link>
        </div>
        <CustomerSearch setSearchKey={setSearchKey} />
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
                {new Array(10).fill('').map((_, index) => (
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
                  ),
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
            {new Array(10).fill('').map((_, index) => (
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
    </div>
  );
};

export default LoyaltyCards;
