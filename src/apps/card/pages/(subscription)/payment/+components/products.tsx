import { useState } from 'react';
import ProductCard from './product-card';
import { Button } from '@/components/ui/button';
import { useGetAllProducts } from '@card/services/Payment';
import { Skeleton } from '@/components/ui/skeleton';
import { ProjectorIcon, ShoppingBagIcon } from 'lucide-react';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { useNavigate } from 'react-router-dom';
import cardRoutes from '@card/routes';

const Products = () => {
  const navigate = useNavigate();
  const [selectedSubscriptionId, setSelectedSubscriptionId] = useState<
    number | null
  >(null);
  const { data, isLoading, isError, error, refetch } = useGetAllProducts();

  const completePaymentHandler = () => {
    if (!selectedSubscriptionId) return;
    navigate(
      cardRoutes.payment_productId.replace(
        ':productId',
        selectedSubscriptionId.toString(),
      ),
    );
  };
  return (
    <div className="mt-6 space-y-8 xl:mt-12">
      {isError ? (
        <ErrorComponentFallback error={error} refetch={refetch} />
      ) : isLoading ? (
        <div className="flex flex-col gap-2">
          {new Array(5).fill('').map((_, index) => (
            <Skeleton key={index} className="w-full h-24" />
          ))}
        </div>
      ) : data && data.length > 0 ? (
        <>
          {/* <div className="text-lg text-center">
            جهت ادامه فرآیند خرید، یکی از محصولات زیر را انتخاب کرده و بر روی
            دکمه <b className="text-primary">تکمیل سفارش</b> کلیک نمایید.
          </div> */}
          {data.map((product, index) => (
            <ProductCard
              key={index}
              item={product}
              isActive={product.id === selectedSubscriptionId}
              onSelect={setSelectedSubscriptionId}
            />
          ))}
        </>
      ) : (
        <div className="text-center flex items-center justify-center flex-col py-20 gap-5">
          <ProjectorIcon className="size-32 text-primary/20" />
          <p>
            در حال حاضر محصولی جهت ارائه به کاربران محترم وجود ندارد.
            <br />
            لطفا در روز های آتی دوباره به این بخش سر بزنید تا از بروز رسانی لیست
            محصولات مطلع شوید.
          </p>
        </div>
      )}
      {selectedSubscriptionId !== null && (
        <div className="w-full fixed bottom-16 right-0 flex items-center justify-center">
          <div className="bg-white w-full max-w-3xl rounded-t-lg flex justify-center p-5 lg:p-3 shadow-lg border">
            <Button
              className="w-full md:w-fit px-10 py-6 lg:py-4 text-lg lg:text-base"
              size="lg"
              onClick={completePaymentHandler}
            >
              تایید و تکمیل سفارش <ShoppingBagIcon className="!size-6" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
