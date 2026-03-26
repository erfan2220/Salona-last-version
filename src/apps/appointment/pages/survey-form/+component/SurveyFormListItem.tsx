import { Dispatch, SetStateAction } from 'react';
import { ISurvey } from '@/apps/appointment/utils/types';
import surveyVector from '@appointment/assets/images/survey.svg';
import { EyeIcon, Share2Icon, Trash2Icon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPersianDate } from '@/utils/date-time';

type Props = {
  data: ISurvey;
  deleteSurveyFormHandler: (loyaltyCardId: number) => void;
  deletePending: boolean;
  shareLinkHandler: (link: string) => void;
  viewResponsesHandler: Dispatch<SetStateAction<ISurvey | undefined>>;
};

const SurveyFormListItem = ({
  data,
  deleteSurveyFormHandler,
  deletePending,
  shareLinkHandler,
  viewResponsesHandler,
}: Props) => {
  const date = data.created_at.split(' ')[0];
  return (
    <div className="w-full flex flex-col gap-1 bg-primary/15 border shadow-sm rounded-3xl py-3 px-5">
      <p className="text-xl font-bold text-primary text-center">فرم نظرسنجی</p>
      <div className="flex items-center gap-2">
        <div className="flex-1 py-3 leading-7">
          <p className="break-word">{data.customer_name}</p>
          <p>{data.customer_phone_number}</p>
          <p>
            وضعیت:{' '}
            {data.complete ? (
              <b className="text-teal-500">پاسخ داده شده</b>
            ) : (
              <b className="text-rose-500">در انتظار پاسخ</b>
            )}
          </p>
          {data.complete && (
            <p>
              میانگین امتیاز:{' '}
              <b className="text-primary me-1 text-xl">
                {data.average_score_percent}
              </b>
              <b className="text-primary text-sm">درصد</b>
            </p>
          )}
          <p className="text-gray-500 text-sm mt-1">
            تاریخ ایجاد: {formatPersianDate(date)}
          </p>
        </div>
        <img src={surveyVector} className="w-[35%]" />
      </div>
      <div className="w-full grid grid-cols-2 gap-3 mt-3">
        {data.complete ? (
          <Button
            className="w-full"
            variant="outline"
            onClick={() => viewResponsesHandler(data)}
          >
            <EyeIcon />
            مشاهده پاسخ‌ها
          </Button>
        ) : (
          <Button
            className="w-full"
            variant="outline"
            onClick={() => shareLinkHandler(data.link)}
          >
            <Share2Icon />
            اشتراک گذاری
          </Button>
        )}
        <Button
          onClick={() => deleteSurveyFormHandler(data.id)}
          isLoading={deletePending}
          className="text-red-500 border-red-500 bg-red-50"
          variant="outline"
        >
          <Trash2Icon />
          حذف
        </Button>
      </div>
    </div>
  );
};

export default SurveyFormListItem;
