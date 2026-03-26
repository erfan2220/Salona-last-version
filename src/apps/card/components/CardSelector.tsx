import { useGetUserCards } from '@card/services/Card';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar } from '@/components/ui/avatar';
import {
  Select,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from '@/components/ui/select';
import { Control, FieldError, FieldValues, Path } from 'react-hook-form';

interface CardSelectProps<T extends FieldValues> {
  control: Control<T, unknown>;
  name: Path<T>;
  error?: FieldError;
  afterOnchange?: () => void;
}

const CardSelector = <T extends FieldValues>({
  control,
  name,
  error,
  afterOnchange,
}: CardSelectProps<T>) => {
  const { data: userCards, isLoading: userCardsLoading } = useGetUserCards();
  if (userCardsLoading) return <Skeleton className="w-full h-9 rounded-full" />;
  if (
    (userCards?.artist_cards && userCards.artist_cards.length > 0) ||
    (userCards?.salon_cards && userCards.salon_cards.length > 0)
  )
    return (
      <Select
        label="کارت مورد نظر خود را جهت تمدید اشتراک انتخاب کنید."
        control={control}
        name={name}
        // rules={{ required: true }}
        getDisplayValue={(c) =>
          `${c.name} ${c.name_work ? `- ( ${c.name_work} )` : ''}`
        }
        error={error}
        afterOnchange={afterOnchange}
      >
        {userCards?.artist_cards && userCards.artist_cards.length > 0 && (
          <SelectGroup>
            <SelectLabel>آرایشگران</SelectLabel>
            {userCards.artist_cards.map((card, index) => (
              <SelectItem key={index} value={card}>
                <div className="flex items-center justify-center gap-2">
                  <Avatar
                    src={
                      !card.profile_photo || card.profile_photo === 'default'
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
              <SelectItem key={index} value={card}>
                <div className="flex items-center justify-center gap-2">
                  <Avatar
                    src={
                      !card.profile_photo || card.profile_photo === 'default'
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
    );
  return <></>;
};

export default CardSelector;
