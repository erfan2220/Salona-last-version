import { useMemo } from 'react';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import {
  useBuySubscription,
  useCheckDiscountCode,
  useGetAllProducts,
} from '@card/services/Payment';
import ProductCard from './product-card';
import { ProjectorIcon, ShoppingCartIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import tooman from '@/assets/images/tooman.svg';
import { Link } from 'react-router-dom';
import { ICardListItem } from '@card/utils/types';
import { numberOnInputHandler } from '@/utils/fa-to-en-numbers';
import CardSelector from '@card/components/CardSelector';
import cardRoutes from '@card/routes';

const CompletePayment = ({ productId }: { productId: string }) => {
  const { data, isLoading, isError, error, refetch } = useGetAllProducts();
  const findedProduct = useMemo(
    () => data?.find((product) => product.id.toString() === productId),
    [data, productId],
  );
  const {
    control,
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm<{
    discountCode: string;
    card?: ICardListItem;
  }>({
    defaultValues: { discountCode: '' },
  });
  const {
    data: checkDiscountCodeData,
    mutate: checkDiscountCode,
    isPending: checkDiscountCodePending,
    reset: resetCheckDiscountCode,
  } = useCheckDiscountCode();
  const checkDiscountCodeHandler = handleSubmit((data) => {
    checkDiscountCode({
      product_id: +productId,
      discount_code: data.discountCode,
    });
  });
  const { mutate: buySubscription, isPending: buySubscriptionPending } =
    useBuySubscription();
  const buySubscriptionHandler = handleSubmit((data) => {
    if (data.card) {
      buySubscription({
        artist_or_salon: data.card.artist_or_salon,
        card_id: data.card.id,
        discount_code: data.discountCode,
        product_id: +productId,
      });
    } else {
      setError('card.id', { type: 'required' });
    }
  });
  const productPrice = useMemo(
    () =>
      findedProduct
        ? (findedProduct.price_after_discount ?? findedProduct.price)
        : 0,
    [findedProduct],
  );
  const taxAmount = useMemo(
    () => (findedProduct ? productPrice * (findedProduct.tax / 100) : 0),
    [findedProduct, productPrice],
  );
  const finalPrice = useMemo(() => {
    return checkDiscountCodeData
      ? checkDiscountCodeData.final_price_with_tax
      : productPrice + taxAmount;
  }, [checkDiscountCodeData, productPrice, taxAmount]);
  return (
    <div className="mt-6 space-y-8 xl:mt-12">
      <h2 className="text-xl text-center font-bold">خلاصه سفارش</h2>
      {isError ? (
        <ErrorComponentFallback error={error} refetch={refetch} />
      ) : isLoading ? (
        <div className="flex flex-col gap-2">
          <Skeleton className="w-full h-20" />
        </div>
      ) : findedProduct ? (
        <ProductCard item={findedProduct} isActive={true} />
      ) : (
        <div className="text-center flex items-center justify-center flex-col py-20 gap-5">
          <ProjectorIcon className="size-32 text-primary/20" />
          <p>محصول مورد نظر یافت نشد.</p>
          <Link to={cardRoutes.payment}>
            <Button>بازگشت به لیست محصولات</Button>
          </Link>
        </div>
      )}
      <fieldset className="w-full border shadow-sm px-3 py-5 rounded-md">
        <legend className="text-lg font-bold bg-white px-10">
          انتخاب کارت
        </legend>
        <CardSelector
          control={control}
          name="card"
          error={errors.card?.id}
          afterOnchange={() => clearErrors('card.id')}
        />
      </fieldset>
      <fieldset className="w-full border shadow-sm px-3 py-5 rounded-md">
        <legend className="text-lg font-bold bg-white px-10">کد تخفیف</legend>
        <div className="flex flex-col gap-5">
          <p>در صورت داشتن کد تخفیف، آن را وارد نمایید.</p>
          <div className="flex w-full items-start gap-2">
            <div className="flex flex-col flex-1">
              <Input
                className={
                  checkDiscountCodeData?.discounted_amount > 0
                    ? 'bg-green-50 border-green-500 text-green-700 !opacity-95'
                    : ''
                }
                placeholder="کد تخفیف"
                {...register('discountCode', {
                  maxLength: {
                    value: 8,
                    message: 'حداکثر تعداد کاراکتر مجاز 8 حرف میباشد',
                  },
                })}
                disabled={!!checkDiscountCodeData?.discounted_amount}
                error={errors.discountCode}
                onInput={numberOnInputHandler}
              />
              {checkDiscountCodeData?.discounted_amount > 0 && (
                <p className="text-green-500 text-sm mt-2 px-2">
                  کد تخفیف اعمال شد.
                </p>
              )}
            </div>
            {checkDiscountCodeData?.discounted_amount > 0 ? (
              <Button
                onClick={() => {
                  setValue('discountCode', '');
                  resetCheckDiscountCode();
                }}
                variant="destructive"
              >
                حذف کد
                <XIcon />
              </Button>
            ) : watch('discountCode') ? (
              <Button
                onClick={checkDiscountCodeHandler}
                isLoading={checkDiscountCodePending}
              >
                ثبت
              </Button>
            ) : (
              <></>
            )}
          </div>
        </div>
      </fieldset>
      <fieldset className="w-full border shadow-sm px-3 py-5 rounded-md">
        <legend className="text-lg font-bold bg-white px-10">
          قابل پرداخت
        </legend>
        <ul className="flex flex-col gap-5">
          <li className="flex items-center gap-2 justify-between">
            <b className="text-sm">هزینه محصول</b>
            <div className="flex items-center gap-2">
              <b className="text-base text-gray-500">
                {productPrice.toLocaleString('en-US')}
              </b>
              <img
                src={tooman}
                alt="تومان"
                className="size-6 -translate-y-2 opacity-80"
              />
            </div>
          </li>
          <li className="flex items-center gap-2 justify-between">
            <b className="text-sm">مالیات بر ارزش افزوده</b>
            <div className="flex items-center gap-2">
              <b className="text-base text-gray-500">
                {taxAmount.toLocaleString('en-US')}
              </b>
              <img
                src={tooman}
                alt="تومان"
                className="size-6 -translate-y-2 opacity-80"
              />
            </div>
          </li>
          <li className="flex items-center gap-2 justify-between">
            <b className="text-sm">تخفیف</b>
            <div className="flex items-center gap-2">
              <b className="text-base text-gray-500">
                {checkDiscountCodeData
                  ? checkDiscountCodeData.discounted_amount.toLocaleString(
                      'en-US',
                    )
                  : 0}
              </b>
              <img
                src={tooman}
                alt="تومان"
                className="size-6 -translate-y-2 opacity-80"
              />
            </div>
          </li>
          <li className="flex items-center gap-2 justify-between border-t pt-5">
            <b>مبلغ نهایی</b>
            <div className="flex items-center gap-2">
              <b className="text-xl text-gray-500">
                {finalPrice.toLocaleString('en-US')}
              </b>
              <img
                src={tooman}
                alt="تومان"
                className="size-8 -translate-y-2 opacity-80"
              />
            </div>
          </li>
        </ul>
      </fieldset>
      {findedProduct && (
        <div className="flex justify-center">
          <Button
            className="w-full md:w-fit px-10 py-6 text-lg"
            size="lg"
            onClick={buySubscriptionHandler}
            isLoading={buySubscriptionPending}
          >
            پرداخت <ShoppingCartIcon className="!size-6" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default CompletePayment;
