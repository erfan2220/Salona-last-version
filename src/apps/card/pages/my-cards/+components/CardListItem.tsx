import { Avatar } from '@/components/ui/avatar';
import type { ICardListItem } from '@card/utils/types';

interface CardListItemProps extends ICardListItem {
  onClick: () => void;
}
const CardListItem = ({
  id,
  type,
  name,
  name_work,
  profile_photo,
  artist_or_salon,
  onClick,
}: CardListItemProps) => {
  return (
    <div
      key={id}
      className="h-full w-36 sm:w-40 md:w-44 bg-white flex flex-col gap-2 justify-center items-center rounded-lg border shadow-md p-3 cursor-pointer"
      onClick={onClick}
    >
      <Avatar
        src={
          !profile_photo || profile_photo === 'default'
            ? artist_or_salon === 'artist'
              ? `/statics-images/prof_${type}.jpg`
              : `/statics-images/prof_s_${type}.jpg`
            : `${import.meta.env.VITE_CARD_API_URL}/${profile_photo}`
        }
        className="size-16"
      />
      <p className="break-word">{name}</p>
      <p className="break-word text-sm">{name_work}</p>
    </div>
  );
};

export default CardListItem;
