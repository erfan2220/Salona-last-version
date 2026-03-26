import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { HoverTooltip } from "@/components/ui/tooltip";
import { useCopy } from "@/hooks/useCopy";
import cardRoutes from "@card/routes";
import {
  useToggleActivationCard,
  useGetAdminCardInfo,
} from "@card/services/Card";
import type { ICardListItem } from "@card/utils/types";
import { CheckIcon, CopyIcon, DownloadIcon, Eye, Trash } from "lucide-react";
import { Link } from "react-router-dom";
import { PERSIAN_MONTH_NAMES } from "@/utils/constants";

const formatDate = (dateTime?: string) => {
  if (!dateTime) return "";
  const splited = dateTime.split(" ");
  const [year, month, day] = splited[0].split("-");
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
        `${import.meta.env.VITE_CARD_API_URL}/${qrcode}`
      );
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = "qrcode.png"; // نام فایل خروجی
      document.body.appendChild(a);
      a.click();
      // Clean up
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
      setDownloadingQRCode(false);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };
  return (
    <div className="w-full max-w-4xl mx-auto max-h-[calc(100dvh-7.5rem)] overflow-y-auto px-3 xs:px-5 pb-8">
      <div className="flex flex-col gap-5">
        {/* ============================= */}
        <div className="w-full">
          <div className="w-1/3">
            <div className=" flex items-center gap-2 justify-center px-2 py-5 rounded-lg">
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
              {isLoading || toggleActivationCardPending ? (
                <Skeleton className="h-5 w-7" />
              ) : data?.card_activity ? (
                <b className="text-teal-500">فعال</b>
              ) : (
                <b className="text-rose-500">غیرفعال</b>
              )}
            </div>

            <div className="flex flex-col gap-5 px-2 py-5 rounded-lg ">
              <div className="bg-white shadow-[0px_2px_8px_#00000033] text-sm sm:text-base flex flex-col text-center items-center gap-2 justify-between p-2 rounded-lg">
                {isLoading ? (
                  <Skeleton className="h-5 w-7" />
                ) : (
                  <b className="text-2xl text-[#AA00FF]">
                    {data?.["Today visits"] ?? "--"}
                  </b>
                )}
                <span className="text-[#2D0A48] font-semibold">بازدید امروز</span>
              </div>
              <div className="bg-white shadow-[0px_2px_8px_#00000033] text-sm sm:text-base flex flex-col text-center items-center gap-2 justify-between p-2 rounded-lg">
                {isLoading ? (
                  <Skeleton className="h-5 w-7" />
                ) : (
                  <b className="text-2xl text-[#AA00FF]">
                    {data?.["This week visits"] ?? "--"}
                  </b>
                )}
                <span className="text-[#2D0A48] font-semibold">بازدید این هفته</span>
              </div>
              <div className="bg-white shadow-[0px_2px_8px_#00000033] text-sm sm:text-base flex flex-col text-center items-center gap-2 justify-between p-2 rounded-lg">
                {isLoading ? (
                  <Skeleton className="h-5 w-7" />
                ) : (
                  <b className="text-2xl text-[#AA00FF]">
                    {data?.["This month visits"] ?? "--"}
                  </b>
                )}
                <span className="text-[#2D0A48] font-semibold">بازدید این ماه</span>
              </div>
            </div>
          </div>
          <div className="w-2/3">
          {/* <img src={data} alt="" /> */}
          </div>
        </div>

        <div className="flex items-center">
          <div className="relative flex-1 z-[2] flex items-center justify-end bg-[#FCF7FF] px-2">
            <div className="flex-1 flex items-center justify-around gap-2 bg-[#FCF7FF] px-2 z-[2] ">
              <p className="text-[#2D0A48] font-semibold">
                باقی مانده از اشتراک
              </p>
              <div className="text-[#AA00FF] size-16 rounded-full flex gap-2 items-center justify-center text-xl font-bold">
                {isLoading ? (
                  <Skeleton className="size-5" />
                ) : (
                  data?.remaining_days ?? "--"
                )}
                <p className="text-[#2D0A48] font-semibold">روز</p>
              </div>
            </div>
          </div>
        </div>
        <div className=" flex flex-col items-center gap-4 justify-center px-2 py-5 rounded-lg">
          <div className="flex-1 w-full bg-[#FCF7FF] flex text-[#2D0A48] font-semibold items-center gap-2 justify-around p-2 rounded-lg">
            <span>لینک کوتاه</span>
            <div className="flex items-center gap-2">
              <a
                href={link_shorten}
                target="_blank"
                className="text-[#AA00FF] hover:underline"
              >
                {link_shorten}
              </a>
              <HoverTooltip label="کپی">
                <Button
                  size="icon"
                  variant="ghost"
                  isLoading={copyState === "loading"}
                  className={`size-10 rounded-full text-primary ${
                    copyState === "success" ? "animate-pulse duration-500" : ""
                  }`}
                  onClick={() => onCopy(link_shorten)}
                >
                  {copyState === "success" ? (
                    <CheckIcon color="#AA00FF" size={20} />
                  ) : (
                    <CopyIcon color="#AA00FF" size={20} />
                  )}
                </Button>
              </HoverTooltip>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 w-full ">
            <img
              src={`${import.meta.env.VITE_CARD_API_URL}/${qrcode}`}
              alt="QR Code"
              className="size-[150px] border border-gray-400 bg-white rounded-md"
            />
            <div className="w-full flex flex-col items-center gap-3 sm:gap-5 justify-center">
              <Link
                to={(artist_or_salon === "artist"
                  ? cardRoutes.card_cardId
                  : cardRoutes.salon_cardId
                ).replace(":cardId", id.toString())}
                className="w-full"
              >
                <Button
                  variant="outline"
                  className="border-2 border-[#A780C3] text-[#2D0A48] bg-white w-full rounded-full"
                >
                  <Eye color="#76558F" />
                  نمایش کارت ویزیت
                </Button>
              </Link>
              <Button
                variant="outline"
                className="border-2 border-[#A780C3] text-[#2D0A48] bg-white w-full rounded-full"
                isLoading={downloadingQRCode}
                onClick={downloadQRCodeHandler}
              >
                <DownloadIcon color="#76558F" />
                دانلود QR Code
              </Button>
            </div>
          </div>
          <Button
            variant="outline"
            className="border-2 text-[#C73A3A] border-[#C73A3A] bg-[#C73A3A0D] w-full rounded-full"
          >
            <Trash color="#C73A3A" />
            حذف کارت ویزیت
          </Button>
        </div>
        <p className="text-sm text-center font-semibold text-[#2D0A48] -mt-4">
          تاریخ ساخت: {formatDate(created_at)}
        </p>
      </div>
    </div>
  );
};

export default AdminCardInfoContent;
