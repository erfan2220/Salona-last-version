import { Pagination } from '@/components/ui/pagination';
import { PlusIcon, TrendingUpDownIcon } from 'lucide-react';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert } from '@/components/ui/alert-dialog';
import AccountingListItem from './AccountingListItem';
import {
  useDeleteIncome,
  useGetAllIncomes,
} from '@/apps/appointment/services/Accounting';
import { Link } from 'react-router-dom';
import { appointmentRoutes } from '@/apps/appointment/routes';
import { Button } from '@/components/ui/button';

const Incomes = () => {
  // ============================================
  // ================ READ ======================
  // ============================================
  const { data, isLoading, error, isError, refetch } = useGetAllIncomes();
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

  return (
    <div>
      <div className="flex items-center justify-end mb-5">
        <Link to={appointmentRoutes.accounting_income_config}>
          <Button>
            درآمد جدید
            <PlusIcon />
          </Button>
        </Link>
      </div>
      {isError ? (
        <ErrorComponentFallback error={error} refetch={refetch} />
      ) : isLoading ? (
        <div className="flex flex-col gap-2">
          {new Array(10).fill('').map((_, index) => (
            <Skeleton key={index} className="w-full h-20" />
          ))}
        </div>
      ) : data?.incomes && data.incomes.length > 0 ? (
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.incomes.map((income, index) => (
            <AccountingListItem
              key={index}
              type="income"
              data={income}
              deleteAccountingFormHandler={deleteIncomeHandler}
              deletePending={deleteIncomePending}
            />
          ))}
          <Pagination totalCount={data.total} pageSize={data.per_page} />
        </div>
      ) : (
        <div className="text-center flex items-center justify-center flex-col py-5 gap-2">
          <TrendingUpDownIcon className="size-24 text-gray-300" />
          <p className="text-gray-500">لیست درآمدها خالی میباشد.</p>
        </div>
      )}
    </div>
  );
};

export default Incomes;
