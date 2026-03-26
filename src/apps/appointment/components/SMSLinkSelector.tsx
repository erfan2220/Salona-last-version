import { useGetUserCards } from '@card/services/Card';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar } from '@/components/ui/avatar';
import {
  Select,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from '@/components/ui/select';
import { FieldError, UseFormReturn } from 'react-hook-form';
import { CheckIcon, CircleHelpIcon } from 'lucide-react';
import { HoverTooltip } from '@/components/ui/tooltip';
import { cn } from '@/utils/cn';

const isNil = (variable: unknown): boolean => {
  return variable === undefined || variable === null;
};

interface CardSelectProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  useFormObject: UseFormReturn<any>;
  description: string;
  otherOptionText: string;
  afterOnchange?: (newValue?: string | null) => void;
}

const SMSLinkSelector = ({
  useFormObject,
  description,
  otherOptionText,
  afterOnchange,
}: CardSelectProps) => {
  const {
    watch,
    control,
    setValue,
    formState: { errors },
  } = useFormObject;
  const isNotCardLink = isNil(watch('sms_card_link'));
  const { data: userCards, isLoading: userCardsLoading } = useGetUserCards();
  if (userCardsLoading) return <Skeleton className="w-full h-16 rounded-lg" />;
  if (
    (userCards?.artist_cards && userCards.artist_cards.length > 0) ||
    (userCards?.salon_cards && userCards.salon_cards.length > 0)
  )
    return (
      <div className="w-full flex flex-col gap-3">
        <div className="flex items-center">
          <p>نوع لینک در پیامک</p>
          <HoverTooltip label={description}>
            <div className="p-2 rounded-full">
              <CircleHelpIcon className="size-5 text-gray-500" />
            </div>
          </HoverTooltip>
        </div>
        <div className="flex gap-2">
          <button
            className={cn(
              'w-full bg-gray-50 flex items-start justify-start gap-3 p-2 border border-gray-300 rounded-lg shadow-sm cursor-pointer',
              isNotCardLink && 'bg-primary/10 border-primary',
            )}
            onClick={() => {
              setValue('sms_card_link', null);
              afterOnchange?.(null);
            }}
          >
            {isNotCardLink ? (
              <div className="size-5 flex items-center justify-center bg-gray-100 shadow-sm border border-primary rounded-full">
                <CheckIcon className="text-primary" />
              </div>
            ) : (
              <div className="size-5 bg-gray-200 shadow-sm border border-gray-400 rounded-full"></div>
            )}
            <p>{otherOptionText}</p>
          </button>
          <button
            className={cn(
              'w-full bg-gray-50 flex items-start justify-start gap-3 p-2 border border-gray-300 rounded-lg shadow-sm cursor-pointer',
              !isNotCardLink && 'bg-primary/10 border-primary',
            )}
            onClick={() => {
              setValue('sms_card_link', '');
              afterOnchange?.('');
            }}
          >
            {!isNotCardLink ? (
              <div className="size-5 flex items-center justify-center bg-gray-100 shadow-sm border border-primary rounded-full">
                <CheckIcon className="text-primary" />
              </div>
            ) : (
              <div className="size-5 bg-gray-200 shadow-sm border border-gray-400 rounded-full"></div>
            )}
            <p>کارت ویزیت من</p>
          </button>
        </div>
        {!isNotCardLink && (
          <Select
            label="کارت مورد نظر خود را انتخاب نمایید"
            control={control}
            name="sms_card_link"
            rules={{ required: true }}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            getDisplayValue={(c: any) =>
              `${c.name} ${c.name_work ? `- ( ${c.name_work} )` : ''}`
            }
            error={errors.sms_card_link as FieldError}
            afterOnchange={afterOnchange}
          >
            {userCards?.artist_cards && userCards.artist_cards.length > 0 && (
              <SelectGroup>
                <SelectLabel>آرایشگران</SelectLabel>
                {userCards.artist_cards.map((card, index) => (
                  <SelectItem
                    key={index}
                    // I don't know why, but the back-end needs address without http protocol
                    value={card.link_shorten.replace('https://', '')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Avatar
                        src={
                          !card.profile_photo ||
                          card.profile_photo === 'default'
                            ? `/statics-images/prof_${card.type}.jpg`
                            : `${import.meta.env.VITE_CARD_API_URL}/${
                                card.profile_photo
                              }`
                        }
                        className="size-9"
                      />
                      {card.name} - ( {card.name_work} )
                    </div>
                  </SelectItem>
                ))}
              </SelectGroup>
            )}
            <hr className="my-2" />
            {userCards?.salon_cards && userCards.salon_cards.length > 0 && (
              <SelectGroup>
                <SelectLabel>سالن‌ها</SelectLabel>
                {userCards.salon_cards.map((card, index) => (
                  <SelectItem
                    key={index}
                    // I don't know why, but the back-end needs address without http protocol
                    value={card.link_shorten.replace('https://', '')}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Avatar
                        src={
                          !card.profile_photo ||
                          card.profile_photo === 'default'
                            ? `/statics-images/prof_s_${card.type}.jpg`
                            : `${import.meta.env.VITE_CARD_API_URL}/${
                                card.profile_photo
                              }`
                        }
                        className="size-9"
                      />
                      {card.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectGroup>
            )}
          </Select>
        )}
      </div>
    );
  return <></>;
};

export default SMSLinkSelector;
