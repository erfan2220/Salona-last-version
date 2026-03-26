import { CardsCategoryEnum } from '@card/utils/enums';
import { artistCardsNames, salonCardsNames } from '@card/data/card-names';
import { CheckCircle2Icon, PaletteIcon } from 'lucide-react';
import { useMemo } from 'react';
import { demoCardsImages } from '@card/data/demo-cards-images';
import { Button } from '@/components/ui/button';

type Props = {
  isArtistMode: boolean;
  type: number;
  selectCardType: (cardId: number) => void;
};

const Step1SelectCard = ({ isArtistMode, type, selectCardType }: Props) => {
  const cards = useMemo(() => {
    return isArtistMode
      ? {
          list: artistCardsNames.sort((a, b) => {
            if (a.type < b.type) return 1;
            if (a.type > b.type) return -1;
            return 0;
          }),
          enum: CardsCategoryEnum.artistCards,
        }
      : { list: salonCardsNames, enum: CardsCategoryEnum.salonCards };
  }, [isArtistMode]);
  const selectedCard = cards.list.find((card) => card.id === type);
  if (selectedCard) {
    return (
      <div className="container mx-auto pb-28 lg:pb-32 pt-10 flex-1 flex flex-col items-center justify-center gap-3">
        <p className="font-bold text-xl">تم انتخاب شده:</p>
        <div
          className="flex flex-col gap-3 h-72 w-36 md:w-52 select-none"
          data-aos="fade-center"
        >
          <div
            className="flex-1 bg-gray-200 shadow-lg rounded-lg bg-cover bg-top hover:bg-bottom transition-all duration-500 cursor-pointer border-2 border-primary"
            style={{
              backgroundImage: `url('${
                demoCardsImages[cards.enum][selectedCard.id]
              }')`,
            }}
          ></div>
          <div className="shadow-md border bg-primary text-white text-xl text-center p-3 rounded-tl-2xl rounded-br-2xl">
            <CheckCircle2Icon className="bg-white inline text-primary rounded-full me-2" />
            {selectedCard.name}
          </div>
        </div>
        <p className="text-lg mt-4">آیا میخواهید تم دیگری را انتخاب نمایید؟</p>
        <Button
          variant="outline"
          className="border-primary text-primary"
          onClick={() => selectCardType(0)}
        >
          <PaletteIcon />
          تغییر تم
        </Button>
      </div>
    );
  }
  return (
    <div className="container mx-auto my-10 pb-8 flex flex-wrap items-center justify-center gap-3">
      {cards.list.map(({ name, id }) => {
        const isActive = type === id;
        return (
          <div
            key={id}
            className="flex flex-col gap-3 h-72 w-36 md:w-52 select-none"
            onClick={() => selectCardType(id)}
          >
            <div
              className={`flex-1 bg-gray-200 shadow-lg rounded-lg bg-cover bg-top hover:bg-bottom transition-all duration-500 cursor-pointer border-2 ${
                isActive ? 'border-primary' : ''
              }`}
              style={{
                backgroundImage: `url('${demoCardsImages[cards.enum][id]}')`,
              }}
            ></div>
            <div
              className={`shadow-md border ${
                isActive ? 'bg-primary text-white' : ''
              } text-xl text-center p-3 rounded-tl-2xl rounded-br-2xl`}
            >
              {isActive && (
                <CheckCircle2Icon className="bg-white inline text-primary rounded-full me-2" />
              )}
              {name}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Step1SelectCard;
