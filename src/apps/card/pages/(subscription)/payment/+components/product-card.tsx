import { cn } from '@/utils/cn';
import { IProduct } from '@card/utils/types';
import { CheckCircle2Icon } from 'lucide-react';
import tooman from '@/assets/images/tooman.svg';

type Props = {
  item: IProduct;
  isActive: boolean;
  onSelect?: (id: number) => void;
};

const ProductCard = ({ item, isActive, onSelect }: Props) => {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-2 max-w-2xl p-4 md:px-8 mx-auto border cursor-pointer rounded-xl transition-all',
        isActive && 'border-primary',
      )}
      onClick={() => {
        if (onSelect) onSelect(item.id);
      }}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1">
          <CheckCircle2Icon
            className={cn(
              'rounded-full size-9 bg-gray-400 text-white',
              isActive && 'bg-primary',
            )}
          />
          <h2
            className={cn(
              'text-start text-lg font-medium text-gray-700 sm:text-xl',
              isActive && 'text-primary',
            )}
          >
            {item.name}
          </h2>
        </div>
      </div>
      <h2
        className={cn(
          'flex items-center justify-center font-semibold gap-1',
          isActive && 'text-primary',
        )}
      >
        <div className="flex flex-col">
          <span
            className={cn(
              item.price_after_discount
                ? 'text-base line-through text-gray-300'
                : 'text-xl md:text-2xl text-gray-500',
            )}
          >
            {item.price.toLocaleString('en-US')}
          </span>
          {item.price_after_discount && (
            <span className="text-xl md:text-2xl text-gray-500">
              {item.price_after_discount.toLocaleString('en-US')}
            </span>
          )}
        </div>
        <img
          src={tooman}
          alt="تومان"
          className="size-8 -translate-y-2 opacity-80"
        />
      </h2>
    </div>
  );
};

export default ProductCard;
