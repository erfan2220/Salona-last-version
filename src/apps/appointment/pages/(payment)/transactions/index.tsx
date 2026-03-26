import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetAllTransactions } from '@appointment/services/Payment';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import payment_error from '@/assets/images/payment-error.svg';

const Transactions = () => {
  const { data, isLoading, isError, error, refetch } = useGetAllTransactions();
  return (
    <div className="min-h-screen">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          تراکنش های من
        </p>
      </div>
      <div className="max-w-[768px] mx-auto p-5 space-y-3 md:text-right leading-8">
        {isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : isLoading ? (
          <div className="flex flex-col gap-2">
            {new Array(5).fill('').map((_, index) => (
              <Skeleton key={index} className="w-full h-40" />
            ))}
          </div>
        ) : data?.transactions && data.transactions.length > 0 ? (
          data.transactions.map((transaction, index) => (
            <div
              key={index}
              className="w-full flex items-center overflow-hidden justify-between p-3 gap-5 bg-primary/10 border border-gray-200 rounded-lg shadow-sm"
            >
              <div className="flex flex-1 flex-col gap-1 text-sm">
                <p className="pb-2">
                  محصول: <b>{transaction.product_name ?? 'نامشخص'}</b>
                </p>
                <p className="border-t border-gray-400 py-2 border-dashed">
                  تاریخ و ساعت: <b dir="ltr">{transaction.transaction_time}</b>
                </p>
                <p className="border-t border-gray-400 pt-2 border-dashed">
                  وضعیت پرداخت:{' '}
                  {transaction.finished === 'successful' ? (
                    <b className="text-teal-500">موفق</b>
                  ) : (
                    <b className="text-rose-500">ناموفق</b>
                  )}
                </p>
                {transaction.finished === 'successful' && transaction.RefID && (
                  <p className="border-t border-gray-400 pt-2 border-dashed">
                    کد رهگیری: <b>{transaction.RefID}</b>
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 w-32 md:w-36">
                {transaction.finished === 'successful' ? (
                  <DotLottieReact
                    height="100%"
                    width="100%"
                    src="/lotties/transaction-sucess.lottie"
                    loop
                    autoplay
                  />
                ) : (
                  <img src={payment_error} height="100%" width="100%" />
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center flex items-center justify-center flex-col py-10">
            <div className="w-full max-w-[300px]">
              <DotLottieReact
                height="100%"
                width="100%"
                src="/lotties/empty-transaction.lottie"
                loop
                autoplay
              />
            </div>
            <p className="text-lg">لیست تراکنش های شما خالی میباشد</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;
