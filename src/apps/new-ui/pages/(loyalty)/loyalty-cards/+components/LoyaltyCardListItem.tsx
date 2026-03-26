import { ILoyaltyCard } from '@/apps/appointment/utils/types';
// import loyaltyVector from '@appointment/assets/images/loyalty.svg';
import { ComponentIcon, EyeIcon, Share2Icon, Trash2Icon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { appointmentRoutes } from '@appointment/routes';
import { Button } from '@/components/ui/button';
import { HoverTooltip } from '@/components/ui/tooltip';
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { formatPersianDate } from '@/utils/date-time';

type Props = {
  data: ILoyaltyCard;
  deleteLoyaltyCardHandler: (loyaltyCardId: number) => void;
  deletePending: boolean;
  shareLinkHandler: (link: string) => void;
};

const LoyaltyCardListItem = ({
  data,
  deleteLoyaltyCardHandler,
  deletePending,
  shareLinkHandler,
}: Props) => {
  const date = data.creation_time.split(' ')[0];
  return (
    <AccordionItem
      value={`loyaltyCard_${data.id}`}
      className="relative bg-white shadow shadow-primary/50 border rounded-xl w-full flex flex-col pb-2 pt-3 px-3 min-h-24 h-fit"
    >
      <div className="absolute -top-3 left-3 w-fit h-7 whitespace-nowrap px-3 text-sm rounded-full bg-white text-primary font-bold border-2 border-primary/30 flex items-center justify-center">
        کارت وفاداری
      </div>
      <div className="relative z-[2]">
        <div className="flex flex-col w-full leading-7">
          <p className="whitespace-nowrap font-bold text-gray-800">
            {data.customer_name}
          </p>
          <p className="text-gray-500">{data.customer_phone_number}</p>
        </div>
      </div>
      <div className="parallelogram w-1/2 h-8 bg-primary/10 mr-auto -mt-4 z-[1]"></div>
      <div className="w-full flex items-end justify-end gap-3 mr-auto mb-2 -mt-9 z-[3]">
        <HoverTooltip label="اشتراک گذاری">
          <Button
            className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA]"
            variant="ghost"
            size="icon"
            onClick={() => shareLinkHandler(data.link)}
          >
            <Share2Icon className="text-white" />
          </Button>
        </HoverTooltip>
        <HoverTooltip label="حذف">
          <Button
            onClick={() => deleteLoyaltyCardHandler(data.id)}
            isLoading={deletePending}
            className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA]"
            variant="ghost"
            size="icon"
          >
            <Trash2Icon className="text-white" />
          </Button>
        </HoverTooltip>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-2">
        <Link
          to={appointmentRoutes.loyaltyCards_update_id.replace(
            ':id',
            data.id.toString(),
          )}
          className="-mb-0.5"
        >
          <Button
            className="w-full border-primary text-gray-700 font-bold"
            variant="outline"
          >
            <ComponentIcon />
            تغییر نوبت‌ها
          </Button>
        </Link>
        <AccordionTrigger className="[&>svg]:hidden p-0">
          <Button
            className="border-primary text-gray-700 font-bold"
            variant="outline"
          >
            <EyeIcon />
            مشاهده جزئیات
          </Button>
        </AccordionTrigger>
      </div>
      <AccordionContent className="text-base space-y-1 pt-5">
        <p className="text-gray-600">
          <b>جایزه: </b> {data.description_of_discount}
        </p>
        {data.extera_description && (
          <p className="text-gray-600">
            <b>توضیحات اضافی: </b> {data.extera_description}
          </p>
        )}
        <p className="text-gray-600">
          <b>پیش‌بینی تعداد حضور‌: </b> {data.predicted_number_of_visits}
        </p>
        <p className="text-gray-600">
          <b>هدیه اولیه: </b> {data.primary_number_of_visits}
        </p>
        <p className="text-gray-600">
          <b>تاریخ ایجاد: </b> {formatPersianDate(date)}
        </p>
      </AccordionContent>
    </AccordionItem>
  );
};

export default LoyaltyCardListItem;
