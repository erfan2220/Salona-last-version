import { useState } from 'react';
import { Pagination } from '@/components/ui/pagination';
import { FileDownIcon, TrendingUpDownIcon, XIcon } from 'lucide-react';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert } from '@/components/ui/alert-dialog';
import AccountingListItem from './AccountingListItem';
import {
  useDeleteExpense,
  useDeleteIncome,
  useDownloadTransactionsExcel,
  useGetCombinationAccountingData,
} from '@/apps/appointment/services/Accounting';
import RangeDateSelector from './RangeDateSelector';
import { IRangeDates } from '@/apps/appointment/utils/types';
import { formatPersianDate } from '@/utils/date-time';
import { Button } from '@/components/ui/button';

const Statistics = () => {
  // ============================================
  // ================ READ ======================
  // ============================================
  const [selectedDates, setSelectedDates] = useState<IRangeDates | undefined>(
    undefined,
  );
  const { data, isLoading, error, isError, refetch } =
    useGetCombinationAccountingData(selectedDates);
  // ============================================
  // ================ DELETE ====================
  // ============================================
  const {
    mutate: downloadTransactionsExcel,
    isPending: downloadTransactionsExcelPending,
  } = useDownloadTransactionsExcel();
  const downloadTransactionsExcelHandler = () => {
    downloadTransactionsExcel(selectedDates);
  };
  // ============================================
  // ================ DELETE ====================
  // ============================================
  const { mutate: deleteIncome, isPending: deleteIncomePending } =
    useDeleteIncome();
  const deleteIncomeHandler = (accountingId?: number) => {
    Alert.fire({
      text: 'آیا از حذف این درآمد اطمینان دارید؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed && accountingId) deleteIncome(accountingId);
    });
  };
  const { mutate: deleteExpense, isPending: deleteExpensePending } =
    useDeleteExpense();
  const deleteExpenseHandler = (accountingId?: number) => {
    Alert.fire({
      text: 'آیا از حذف این هزینه اطمینان دارید؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed && accountingId) deleteExpense(accountingId);
    });
  };
  // ============================================

  if (!selectedDates) return <RangeDateSelector setDates={setSelectedDates} />;
  return (
    <div>
      <div className="relative flex items-center gap-2 py-2 px-4 border rounded-lg shadow-sm cursor-pointer bg-gray-100 border-gray-400 mb-6">
        <div className="flex flex-col flex-1 leading-7">
          <p>بازه انتخاب شده:</p>
          <p>
            از<b> {formatPersianDate(selectedDates.startDate)}</b>
          </p>
          <p>
            تا<b> {formatPersianDate(selectedDates.endDate)}</b>
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-3">
          <Button
            className="w-full"
            onClick={downloadTransactionsExcelHandler}
            isLoading={downloadTransactionsExcelPending}
          >
            <FileDownIcon />
            خروجی اکسل
          </Button>
          <Button
            variant="outline"
            className="w-full border-primary text-primary"
            onClick={() => setSelectedDates(undefined)}
          >
            لغو فیلتر
            <XIcon />
          </Button>
        </div>
      </div>
      {isError ? (
        <ErrorComponentFallback error={error} refetch={refetch} />
      ) : isLoading ? (
        <div className="flex flex-col gap-2">
          {new Array(10).fill('').map((_, index) => (
            <Skeleton key={index} className="w-full h-20" />
          ))}
        </div>
      ) : data?.transactions && data.transactions.length > 0 ? (
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.transactions.map((transaction, index) => (
            <AccountingListItem
              key={index}
              type={transaction.type}
              data={transaction}
              deleteAccountingFormHandler={
                transaction.type === 'income'
                  ? deleteIncomeHandler
                  : deleteExpenseHandler
              }
              deletePending={deleteIncomePending || deleteExpensePending}
            />
          ))}
          <Pagination totalCount={data.total} pageSize={data.per_page} />
        </div>
      ) : (
        <div className="text-center flex items-center justify-center flex-col py-5 gap-2">
          <TrendingUpDownIcon className="size-24 text-gray-300" />
          <p className="text-gray-500">لیست خالی میباشد.</p>
        </div>
      )}
    </div>
  );
};

export default Statistics;
