import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { cn } from '@/utils/cn';
import { CheckIcon } from 'lucide-react';
import { ISMSPattern } from '../utils/types';
import { useCallback } from 'react';
import { formatPersianDate } from '@/utils/date-time';
import reactHtmlParser from 'react-html-parser';

const replaceTemplateKeys = {
  service: '{service}',
  time: '{time}',
  date: '{date}',
  artistName: '{artist}',
  phoneNumber: '{phone_number}',
  amount: '{Amount}',
  days: '{days}',
};
interface IReplaceData {
  artistName?: string | null;
  phoneNumber?: string | null;
  time?: string | null;
  date?: string | null;
  service?: string | null;
  smsCardLink?: string | null;
  amount?: string | number | null;
  days?: string | number | null;
}
// eslint-disable-next-line react-refresh/only-export-components
export const replaceDataInSMSPattern = (
  text: string,
  replaceData: IReplaceData,
) => {
  return text
    .replace(/\n/g, '<br/>')
    .replace(
      new RegExp(replaceTemplateKeys.service, 'g'),
      replaceData.service ? `<b>${replaceData.service}</b>` : '---',
    )
    .replace(
      new RegExp(replaceTemplateKeys.date, 'g'),
      replaceData.date
        ? `<b>${formatPersianDate(replaceData.date)}</b>`
        : '--/--/--',
    )
    .replace(
      new RegExp(replaceTemplateKeys.time, 'g'),
      replaceData.time ? `<b>${replaceData.time}</b>` : '--:--',
    )
    .replace(
      new RegExp(replaceTemplateKeys.amount, 'g'),
      replaceData.amount ? `<b>${replaceData.amount}</b>` : '----',
    )
    .replace(
      new RegExp(replaceTemplateKeys.days, 'g'),
      replaceData.days ? `<b>${replaceData.days}</b>` : '--',
    )
    .replace(
      new RegExp(replaceTemplateKeys.artistName, 'g'),
      replaceData.artistName ?? 'نام آرایشگر',
    )
    .replace(
      new RegExp(replaceTemplateKeys.phoneNumber, 'g'),
      replaceData.smsCardLink ?? replaceData.phoneNumber ?? 'شماره موبایل',
    );
};
type Props = {
  data: ISMSPattern[];
  showModal: boolean;
  onClose: () => void;
  value: string | null;
  onChange: (pattnern: ISMSPattern) => void;
  replaceData: IReplaceData;
};
const SMSPatternSelector = ({
  data,
  showModal,
  onClose,
  value,
  onChange,
  replaceData,
}: Props) => {
  const replaceDataInText = useCallback(
    (text: string) => replaceDataInSMSPattern(text, replaceData),
    [replaceData],
  );
  return (
    <Modal
      isOpen={showModal}
      onClose={onClose}
      size="sm"
      title="انتخاب محتوای پیام"
      footer={<Button onClick={onClose}>انتخاب</Button>}
    >
      <div className="max-h-[60vh] overflow-auto flex flex-col gap-3 py-3 px-5">
        {data.length > 0 ? (
          data.map((pt) => {
            const isChecked = pt.id === value;
            const convertedText = replaceDataInText(pt.text);
            return (
              <div
                key={pt.id}
                className={cn(
                  'w-full bg-gray-50 flex items-start justify-start gap-3 p-2 border border-gray-300 rounded-lg shadow-sm cursor-pointer',
                  isChecked && 'bg-primary/10 border-primary',
                )}
                onClick={() =>
                  onChange({
                    ...pt,
                    text: convertedText,
                  })
                }
              >
                {isChecked ? (
                  <div className="size-5 flex items-center justify-center bg-gray-100 shadow-sm border border-primary rounded-full">
                    <CheckIcon className="text-primary" />
                  </div>
                ) : (
                  <div className="size-5 bg-gray-200 shadow-sm border border-gray-400 rounded-full"></div>
                )}
                <div className="relative flex flex-col flex-1 gap-1 text-sm">
                  <p>{reactHtmlParser(convertedText)}</p>
                  <div
                    className={cn(
                      'border border-gray-300 shadow-sm py-1 px-2 text-xs rounded-md mr-auto',
                      isChecked && 'border-primary',
                    )}
                  >
                    در این الگو{' '}
                    <b className="text-base text-rose-600">{pt.smsCount}</b>{' '}
                    پیامک کسر می‌شود.
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-gray-500 my-20">
            لیست الگو های پیام برای این بخش خالی میباشد.
          </p>
        )}
      </div>
    </Modal>
  );
};

export default SMSPatternSelector;
