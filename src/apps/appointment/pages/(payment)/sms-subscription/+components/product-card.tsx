import { cn } from '@/utils/cn';
import { IProduct } from '@appointment/utils/types';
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
        'w-full h-full relative shadow-sm border-2 bg-primary/10 rounded-2xl',
        'flex flex-col sm:flex-row-reverse items-center justify-center',
        'sm:justify-between sm:h-fit sm:max-h-[150px]',
        'max-w-2xl mx-auto cursor-pointer',
        isActive && 'border-primary shadow-primary/50',
      )}
      onClick={() => {
        if (onSelect) onSelect(item.id);
      }}
    >
      <div
        className={cn(
          'relative -top-16 sm:-top-10 -mb-16 sm:m-0 sm:left-10 w-3/5 sm:w-[30%] h-48 object-cover bg-[#f8e9ff] rounded-t-full p-5 flex items-center justify-center',
          isActive && 'border-t-2 border-primary shadow-primary/50',
        )}
      >
        <img
          src={import.meta.env.VITE_APP_API_URL + item.banner}
          className="h-full w-auto"
        />
      </div>
      <div className="flex h-full flex-1 flex-col gap-2 p-2 sm:p-3 items-center sm:items-start justify-between sm:justify-center text-center">
        <h2
          className={cn(
            'text-start text-xl font-bold text-gray-700 whitespace-nowrap',
            isActive && 'text-primary',
          )}
        >
          {item.name}
        </h2>
        <div
          className={cn(
            'my-1 sm:mb-0 sm:mt-2 flex items-center justify-center gap-1',
            isActive && 'text-primary',
          )}
        >
          <div className="flex flex-col">
            <p
              className={cn(
                item.price_after_discount
                  ? 'text-lg line-through text-gray-500'
                  : 'text-xl text-gray-700',
              )}
            >
              {item.price.toLocaleString('en-US')}
            </p>
            {item.price_after_discount && (
              <p className="text-xl text-gray-700">
                {item.price_after_discount.toLocaleString('en-US')}
              </p>
            )}
          </div>
          <img
            src={tooman}
            alt="تومان"
            className="size-7 -translate-y-1 opacity-80"
          />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
