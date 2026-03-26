import { Button } from '@/components/ui/button';
import {
  BookUserIcon,
  CheckIcon,
  EyeIcon,
  HeartOffIcon,
  PhoneCallIcon,
  XIcon,
} from 'lucide-react';
import userCardBanner from '@appointment/assets/images/user-card-banner.svg';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { HoverTooltip } from '@/components/ui/tooltip';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import PersonelAccessList from './PersonelAccessList';
import { formatPersianDate } from '@/utils/date-time';
import {
  useGetPersonelRelationShips,
  useSendResponseToAdmin,
} from '@appointment/services/Personel';
import { useGetUserInfo } from '@appointment/services/User';
import { Alert } from '@/components/ui/alert-dialog';
import { PersonelStatusType } from '@/apps/appointment/utils/types';
import { useEffect, useMemo, useState } from 'react';
import PersonelFilter from './PersonelFilter';

type Props = {
  cancelRelationshipHandler: (phoneNumber: string) => void;
};
const PersonelAsPersonelList = ({ cancelRelationshipHandler }: Props) => {
  const [filter, setFilter] = useState<PersonelStatusType>('accepted');
  // ============================================
  // ================= READ =====================
  // ============================================
  const { data: userInfo } = useGetUserInfo();
  const { data, isLoading, error, isError, refetch } =
    useGetPersonelRelationShips();
  const filteredItems = useMemo(() => {
    if (!data) return [];
    if (filter === 'all') return data.as_personel;
    return data.as_personel.filter((item) => item.status === filter);
  }, [data, filter]);
  useEffect(() => {
    const findedPendingItem = data?.as_personel?.find(
      (p) => p.status === 'pending',
    );
    if (findedPendingItem) setFilter('pending');
  }, [data]);
  // ============================================
  // =============== RESPONSE ===================
  // ============================================
  const { mutate: sendResponseToAdmin } = useSendResponseToAdmin();
  const sendResponseToAdminHandler = (
    admin_id: number,
    action: 'accept' | 'reject',
  ) => {
    Alert.fire({
      text: `آیا از ${
        action === 'accept' ? 'تایید' : 'رد'
      } این درخواست اطمینان دارید؟`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed) sendResponseToAdmin({ admin_id, action });
    });
  };
  // ============================================

  return (
    <div>
      <div className="flex items-center mb-10">
        <PersonelFilter value={filter} onChange={setFilter} />
      </div>
      {isError ? (
        <ErrorComponentFallback error={error} refetch={refetch} />
      ) : isLoading ? (
        <div className="flex flex-col gap-2">
          {new Array(10).fill('').map((_, index) => (
            <Skeleton key={index} className="w-full h-20" />
          ))}
        </div>
      ) : filteredItems.length > 0 ? (
        <Accordion
          className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-8"
          type="single"
          collapsible
        >
          {filteredItems.map((admin, index) => {
            const [createdDate, createdTime] = admin.created?.split(' ') ?? [];
            const [decisionDate, decisionTime] =
              admin.decision_time?.split(' ') ?? [];
            const [canceledDate, canceledTime] =
              admin.canceled_time?.split(' ') ?? [];
            return (
              <AccordionItem
                key={index}
                value={`personel_${admin.admin_id}_${index}`}
                className="h-fit bg-white shadow shadow-primary/50 border rounded-l-2xl rounded-r-sm w-full flex flex-col pb-2 px-3"
              >
                <div className="relative w-[85%] xs:w-[90%] z-[2] -ms-7">
                  <img src={userCardBanner} className="w-full" />
                  <div className="absolute -top-3 right-3 size-7 text-sm rounded-full bg-white text-primary font-bold border-2 border-primary flex items-center justify-center me-10">
                    {index + 1}
                  </div>
                  <div className="flex gap-2 pr-10 items-center justify-center w-full absolute top-1/2 -translate-y-1/2 -mt-1 left-3">
                    <div className="flex-1">
                      <p className="whitespace-nowrap font-bold text-gray-800 mb-0.5">
                        {admin.admin_name}
                      </p>
                      <p className="text-gray-500 text-sm">
                        {admin.admin_phone}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="parallelogram w-1/2 h-8 bg-primary/10 mr-auto -mt-12 z-[1]"></div>
                <div className="flex items-end justify-end gap-3 w-1/2 mr-auto mb-2 -mt-10 z-[3]">
                  <HoverTooltip label="تماس">
                    <a
                      className="rounded-full bg-primary hover:bg-primary size-9 flex items-center justify-center"
                      href={`tel:${admin.admin_phone}`}
                    >
                      <PhoneCallIcon className="text-white size-4" />
                    </a>
                  </HoverTooltip>
                </div>
                {admin.status === 'accepted' && (
                  <p className="text-sm text-gray-700">
                    <b>وضعیت: </b>{' '}
                    <b className="text-green-600">درحال همکاری</b>
                  </p>
                )}
                <div className="grid grid-cols-2 gap-2 mt-3">
                  {admin.status !== 'accepted' && (
                    <div className="flex items-center">
                      <p className="text-sm text-gray-700 text-center">
                        <b>وضعیت: </b>{' '}
                        {admin.status === 'pending' ? (
                          <b className="text-yellow-600">در انتظار پاسخ</b>
                        ) : admin.status === 'rejected' ? (
                          <b className="text-red-600">درخواست رد شده</b>
                        ) : admin.status === 'canceled' ? (
                          <b className="text-red-600">اتمام همکاری</b>
                        ) : (
                          <b>نامشخص</b>
                        )}
                      </p>
                    </div>
                  )}
                  <AccordionTrigger className="[&>svg]:hidden p-0">
                    <Button
                      className="ms-auto border-primary text-gray-700 font-bold"
                      variant="outline"
                    >
                      <EyeIcon />
                      جزئیات
                    </Button>
                  </AccordionTrigger>
                  {admin.status === 'accepted' ? (
                    <Button
                      className="border-primary text-gray-700 font-bold"
                      variant="outline"
                      onClick={() =>
                        cancelRelationshipHandler(admin.admin_phone)
                      }
                    >
                      <HeartOffIcon />
                      اتمام همکاری
                    </Button>
                  ) : admin.status === 'pending' ? (
                    <>
                      <Button
                        className="border-green-600 text-green-600 font-bold"
                        variant="outline"
                        onClick={() =>
                          sendResponseToAdminHandler(admin.admin_id, 'accept')
                        }
                      >
                        <CheckIcon />
                        تایید درخواست
                      </Button>
                      <Button
                        className="border-red-600 text-red-600 font-bold"
                        variant="outline"
                        onClick={() =>
                          sendResponseToAdminHandler(admin.admin_id, 'reject')
                        }
                      >
                        <XIcon />
                        رد درخواست
                      </Button>
                    </>
                  ) : (
                    <></>
                  )}
                </div>
                <AccordionContent className="text-base pt-5 space-y-3">
                  <p className="text-sm text-gray-700">
                    <b>ارسال درخواست: </b>{' '}
                    <span>
                      {formatPersianDate(createdDate)} -{' '}
                      {createdTime?.slice(0, 5)}
                    </span>
                  </p>
                  {admin.decision_time && (
                    <p className="text-sm text-gray-700">
                      <b>پاسخ به درخواست: </b>{' '}
                      <span>
                        {formatPersianDate(decisionDate)} -{' '}
                        {decisionTime?.slice(0, 5)}
                      </span>
                    </p>
                  )}
                  {admin.status === 'accepted' && userInfo ? (
                    <div className="border-t pt-2">
                      <p className="text-gray-700 font-bold">دسترسی‌های من</p>
                      <PersonelAccessList
                        personelId={userInfo?.current_user.id}
                        defaultValues={admin.accessibilities}
                        readonly
                      />
                    </div>
                  ) : admin.canceled_time ? (
                    <p className="text-sm text-gray-700">
                      <b>اتمام همکاری: </b>{' '}
                      <span>
                        {formatPersianDate(canceledDate)} -{' '}
                        {canceledTime?.slice(0, 5)}
                      </span>
                    </p>
                  ) : (
                    <></>
                  )}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      ) : (
        <div className="text-center flex items-center justify-center flex-col py-5 gap-5">
          <BookUserIcon className="size-24 text-gray-300" />
          <p className="text-gray-500">
            لیست مدیران{' '}
            {filter === 'pending' ? (
              <b className="text-yellow-500">در انتظار پاسخ</b>
            ) : filter === 'accepted' ? (
              <b className="text-green-500">در حال همکاری</b>
            ) : filter === 'rejected' ? (
              <b className="text-red-500">درخواست رد شده</b>
            ) : filter === 'canceled' ? (
              <b className="text-red-500">اتمام همکاری</b>
            ) : (
              ''
            )}{' '}
            شما خالی میباشد.
          </p>
        </div>
      )}
    </div>
  );
};

export default PersonelAsPersonelList;
