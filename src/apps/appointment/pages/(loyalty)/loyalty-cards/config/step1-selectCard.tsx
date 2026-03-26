import { Button } from '@/components/ui/button';
import { CheckCircle2Icon, PaletteIcon } from 'lucide-react';
import c1 from '@appointment/assets/images/loyalty-cards/c1.png';
import c2 from '@appointment/assets/images/loyalty-cards/c2.png';
import c3 from '@appointment/assets/images/loyalty-cards/c3.png';
import c4 from '@appointment/assets/images/loyalty-cards/c4.png';

const items = [
  {
    id: 1,
    name: 'اکو',
    image: c1,
  },
  {
    id: 2,
    name: 'رادیانس',
    image: c2,
  },
  {
    id: 3,
    name: 'ویسپر',
    image: c3,
  },
  {
    id: 4,
    name: 'انچنت',
    image: c4,
  },
];

type Props = {
  type: number;
  selectCardType: (cardId: number) => void;
};
const Step1SelectCard = ({ type, selectCardType }: Props) => {
  const selectedCard = items.find((card) => card.id === type);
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
              backgroundImage: `url('${selectedCard.image}')`,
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
      {items.map(({ name, id, image }) => {
        const isActive = type === id;
        return (
          <div
            key={id}
            className="flex flex-col gap-3 h-64 w-36 md:w-52 select-none"
            onClick={() => selectCardType(id)}
          >
            <div
              className={`flex-1 bg-gray-200 shadow-lg rounded-lg bg-cover bg-top hover:bg-bottom transition-all duration-500 cursor-pointer border-2 ${
                isActive ? 'border-primary' : ''
              }`}
              style={{
                backgroundImage: `url('${image}')`,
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
