import { IAccounting } from '@/apps/appointment/utils/types';
import incomeVector from '@appointment/assets/images/income.svg';
import expenceVector from '@appointment/assets/images/expence.svg';
import { PenIcon, Trash2Icon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPersianDate } from '@/utils/date-time';
import { Link } from 'react-router-dom';
import { appointmentRoutes } from '@/apps/appointment/routes';

type Props = {
  type: 'income' | 'expense';
  data: IAccounting;
  deleteAccountingFormHandler: (accountingId?: number) => void;
  deletePending: boolean;
};

const AccountingListItem = ({
  type,
  data,
  deleteAccountingFormHandler,
  deletePending,
}: Props) => {
  return (
    <div className="w-full flex flex-col gap-1 bg-primary/15 border shadow-sm rounded-3xl py-3 px-5">
      <p className="text-xl font-bold text-primary text-center">
        {type === 'income' ? 'درآمد' : 'هزینه'}
      </p>
      <div className="flex items-center gap-2">
        <div className="flex-1 leading-7">
          <p>{formatPersianDate(data.date)}</p>
          <p>
            مبلغ:{' '}
            <b
              className={`${
                type === 'income' ? 'text-green-500' : 'text-red-500'
              } me-1 text-xl`}
            >
              {data.amount.toLocaleString()}
            </b>
            تومان
          </p>
          <p>توضیحات: {data.description || '--'}</p>
        </div>
        <img
          src={type === 'income' ? incomeVector : expenceVector}
          className="w-[35%]"
        />
      </div>
      <div className="w-full grid grid-cols-2 gap-3 mt-3">
        <Link
          to={(type === 'income'
            ? appointmentRoutes.accounting_income_config_id
            : appointmentRoutes.accounting_expense_config_id
          ).replace(':id', data.id?.toString() || '')}
        >
          <Button className="w-full" variant="outline">
            <PenIcon />
            ویرایش
          </Button>
        </Link>
        <Button
          onClick={() => deleteAccountingFormHandler(data.id)}
          isLoading={deletePending}
          className="text-red-500 border-red-500 bg-red-50"
          variant="outline"
        >
          <Trash2Icon />
          حذف
        </Button>
      </div>
    </div>
  );
};

export default AccountingListItem;
