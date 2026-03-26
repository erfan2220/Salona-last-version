import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { HoverTooltip } from '@/components/ui/tooltip';
import { useCopy } from '@/hooks/useCopy';
import cardRoutes from '@card/routes';
import {
  useToggleActivationCard,
  useGetAdminCardInfo,
} from '@card/services/Card';
import type { ICardListItem } from '@card/utils/types';
import { CheckIcon, CopyIcon, DownloadIcon, LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PERSIAN_MONTH_NAMES } from '@/utils/constants';


const formatDate = (dateTime?: string) => {
  if (!dateTime) return '';
  const splited = dateTime.split(' ');
  const [year, month, day] = splited[0].split('-');
  const persianMonth = PERSIAN_MONTH_NAMES[+month - 1];
  const time = splited[1];
  return `${day} ${persianMonth} ${year} ساعت: ${time}`;
};

const AdminCardInfoContent = ({
  id,
  link_shorten,
  qrcode,
  created_at,
  artist_or_salon,
}: ICardListItem) => {
  const { state: copyState, onCopy } = useCopy();
  const {
    mutate: toggleActivationCard,
    isPending: toggleActivationCardPending,
  } = useToggleActivationCard();
  const { data, isLoading } = useGetAdminCardInfo({
    artist_or_salon,
    card_id: id,
  });
  const [downloadingQRCode, setDownloadingQRCode] = useState(false);
  const downloadQRCodeHandler = async (): Promise<void> => {
    try {
      setDownloadingQRCode(true);
      const response = await fetch(
        `${import.meta.env.VITE_CARD_API_URL}/${qrcode}`,
      );
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = 'qrcode.png'; // نام فایل خروجی
      document.body.appendChild(a);
      a.click();
      // Clean up
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
      setDownloadingQRCode(false);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };
  return (
    <div className="w-full max-w-4xl mx-auto max-h-[calc(100dvh-7.5rem)] overflow-y-auto px-3 xs:px-5 pb-8">
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="text-xl font-bold">جزئیات کارت</p>
          <p className="text-sm">ساخته شده در: {formatDate(created_at)}</p>
        </div>
        <div className="bg-primary/20 flex items-center gap-2 justify-between px-2 py-5 rounded-lg">
          <span>وضعیت کارت</span>
          {isLoading || toggleActivationCardPending ? (
            <Skeleton className="h-5 w-7" />
          ) : data?.card_activity ? (
            <b className="text-teal-500">فعال</b>
          ) : (
            <b className="text-rose-500">غیرفعال</b>
          )}
          {toggleActivationCardPending ? (
            <Skeleton className="h-5 w-10 rounded-full" />
          ) : (
            <Switch
              checked={data?.card_activity}
              onCheckedChange={(c) => {
                toggleActivationCard({
                  status: c,
                  requestBody: {
                    artist_or_salon,
                    card_id: id,
                  },
                });
              }}
            />
          )}
        </div>
        <div className="grid grid-cols-3 gap-5 bg-primary/20 px-2 py-5 rounded-lg">
          <div className="bg-white text-sm sm:text-base flex flex-col text-center items-center gap-2 justify-between p-2 rounded-lg">
            {isLoading ? (
              <Skeleton className="h-5 w-7" />
            ) : (
              <b className="text-2xl text-primary">
                {data?.['Today visits'] ?? '--'}
              </b>
            )}
            <span>بازدید امروز</span>
          </div>
          <div className="bg-white text-sm sm:text-base flex flex-col text-center items-center gap-2 justify-between p-2 rounded-lg">
            {isLoading ? (
              <Skeleton className="h-5 w-7" />
            ) : (
              <b className="text-2xl text-primary">
                {data?.['This week visits'] ?? '--'}
              </b>
            )}
            <span>بازدید این هفته</span>
          </div>
          <div className="bg-white text-sm sm:text-base flex flex-col text-center items-center gap-2 justify-between p-2 rounded-lg">
            {isLoading ? (
              <Skeleton className="h-5 w-7" />
            ) : (
              <b className="text-2xl text-primary">
                {data?.['This month visits'] ?? '--'}
              </b>
            )}
            <span>بازدید این ماه</span>
          </div>
        </div>
        <div className="flex items-center">
          <div className="relative flex-1 z-[2] flex items-center justify-end bg-primary/20 p-2 pl-4 rounded-l-full rounded-r-xl">
            <div className="flex-1 flex items-center justify-between gap-2 bg-white p-2 rounded-l-full rounded-r-xl z-[2] shadow-xl">
              <p>باقی مانده از اشتراک</p>
              <div className="bg-primary size-16 rounded-full flex items-center justify-center text-white text-xl font-bold">
                {isLoading ? (
                  <Skeleton className="size-5" />
                ) : (
                  data?.remaining_days ?? '--'
                )}
              </div>
            </div>
            <div className="absolute left-0 size-28 border-[10px] border-primary rounded-full z-[1] shadow-xl"></div>
          </div>
          <div className="size-[70px] flex items-center -mr-1">
            <div className="bg-[#F2D5FF] size-12 flex items-center justify-center z-[1]">
              روز
            </div>
            <div className="bg-[#F2D5FF] size-[35px] rotate-45 -mr-5"></div>
          </div>
        </div>
        <div className="bg-primary/20 flex flex-col items-center gap-4 justify-center px-2 py-5 rounded-lg">
          <div className="flex-1 w-[90%] bg-white flex items-center gap-2 justify-between p-2 rounded-lg">
            <span>لینک کوتاه</span>
            <a
              href={link_shorten}
              target="_blank"
              className="text-blue-500 hover:underline"
            >
              {link_shorten}
            </a>
            <HoverTooltip label="کپی">
              <Button
                size="icon"
                variant="ghost"
                isLoading={copyState === 'loading'}
                className={`size-10 rounded-full bg-primary/10 text-primary ${
                  copyState === 'success' ? 'animate-pulse duration-500' : ''
                }`}
                onClick={() => onCopy(link_shorten)}
              >
                {copyState === 'success' ? <CheckIcon /> : <CopyIcon />}
              </Button>
            </HoverTooltip>
          </div>
          <img
            src={`${import.meta.env.VITE_CARD_API_URL}/${qrcode}`}
            alt="QR Code"
            className="size-[250px] border border-gray-400 bg-white rounded-md"
          />
          <div className="w-full flex items-center gap-3 sm:gap-5 justify-center">
            <Link
              to={(artist_or_salon === 'artist'
                ? cardRoutes.card_cardId
                : cardRoutes.salon_cardId
              ).replace(':cardId', id.toString())}
            >
              <Button variant="outline">
                نمایش کارت ویزیت
                <LinkIcon />
              </Button>
            </Link>
            <Button
              variant="outline"
              isLoading={downloadingQRCode}
              onClick={downloadQRCodeHandler}
            >
              دانلود QR Code <DownloadIcon />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCardInfoContent;
