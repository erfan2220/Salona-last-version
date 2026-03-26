import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useParams } from 'react-router-dom';
import type { IAccounting } from '@appointment/utils/types';
import { Button } from '@/components/ui/button';
import { appointmentRoutes } from '@appointment/routes';
import moment from 'jalali-moment';
import {
  useGetExpenseById,
  useGetIncomeById,
  useUpsertExpense,
  useUpsertIncome,
} from '@appointment/services/Accounting';
import { Input } from '@/components/ui/input';
import { farsiDigitsConverter } from '@/utils/fa-to-en-numbers';
import { wordifyfa } from '@appointment/utils/wordifyfa';
import { DateTimeInput } from '@/components/DateTimeInput';
import { Textarea } from '@/components/ui/textarea';
import { PageLoading } from '@/components/PageLoading';
import incomeVector from '@appointment/assets/images/income.svg';
import expenceVector from '@appointment/assets/images/expence.svg';

const jalaliMoment = moment().locale('fa');
const today = jalaliMoment.format('jYYYY-jMM-jDD');
const initialAccounting: IAccounting = {
  description: '',
  date: today,
  amount: '',
};

const AccountingConfig = () => {
  const { id = '' } = useParams();
  const { pathname } = useLocation();
  const formType = useMemo(
    () => (pathname.includes('income') ? 'income' : 'expense'),
    [],
  );
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm({ defaultValues: initialAccounting });
  // ============================================
  // =========== CREATE OR UPDATE ===============
  // ============================================
  const { mutate: upsertIncome, isPending: upsertIncomePending } =
    useUpsertIncome();
  const { mutate: upsertExpence, isPending: upsertExpencePending } =
    useUpsertExpense();
  const upsertAccountingHandler = handleSubmit((data) => {
    const requestBody = {
      ...data,
      amount: +data.amount.toString().replace(/,/g, ''),
    };
    if (formType === 'income') {
      upsertIncome(requestBody);
    } else {
      upsertExpence(requestBody);
    }
  });
  // ============================================
  // ================= EDIT =====================
  // ============================================
  const { data: currentIncomeData, isLoading: currentIncomeDataLoading } =
    useGetIncomeById(id && pathname.includes('income') ? id : undefined);
  const { data: currentExpenseData, isLoading: currentExpenseDataLoading } =
    useGetExpenseById(id && pathname.includes('expense') ? id : undefined);
  useEffect(() => {
    if (currentIncomeData) {
      reset({
        ...currentIncomeData,
        amount: currentIncomeData.amount.toLocaleString(),
      });
    } else if (currentExpenseData) {
      reset({
        ...currentExpenseData,
        amount: currentExpenseData.amount.toLocaleString(),
      });
    }
  }, [currentIncomeData, currentExpenseData]);

  return (
    <div className="relative min-h-screen flex flex-col !pb-16">
      <PageLoading
        show={
          Boolean(id) && (currentIncomeDataLoading || currentExpenseDataLoading)
        }
      />
      {formType === 'income' ? (
        <>
          <div className="relative flex justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-40 rounded-b-[4rem] lg:rounded-b-[8rem] py-10">
            <p
              className="text-center text-2xl font-bold text-gray-700"
              data-aos="fade-up"
            >
              درآمد
            </p>
          </div>
          <img
            src={incomeVector}
            className="w-56 lg:w-64 h-auto mx-auto -translate-y-16 -mb-16"
          />
        </>
      ) : (
        <>
          <div className="relative flex justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-40 rounded-b-[4rem] lg:rounded-b-[8rem] py-10">
            <p
              className="text-center text-2xl font-bold text-gray-700"
              data-aos="fade-up"
            >
              هزینه
            </p>
          </div>
          <img
            src={expenceVector}
            className="w-36 lg:w-44 h-auto mx-auto -translate-y-16 -mb-16"
          />
        </>
      )}
      <div className="w-full max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 p-5 md:p-10">
        <div className="relative">
          <Input
            label={
              <>
                مبلغ
                <sup>(تومان)</sup>
              </>
            }
            required
            // type="number"
            inputMode="numeric"
            {...register('amount', {
              required: true,
              maxLength: {
                value: 11, // 11 because of , seprator
                message: 'حداکثر تعداد ارقام مجاز 9 رقم میباشد',
              },
              validate: (value) => {
                const isNumeric = /^[0-9,]+$/.test(value.toString());
                if (!isNumeric) return 'مبلغ وارد شده صحیح نیست.';
              },
            })}
            error={errors.amount}
            onInput={(e) => {
              const target = e.target as HTMLInputElement;
              if (!target.value) {
                target.value = '';
                return;
              }
              const enDigitsValue = farsiDigitsConverter(target.value);
              const digits = enDigitsValue.replace(/\D/g, '');
              const formattedValue = Number(digits).toLocaleString('en-US');
              target.value = formattedValue;
            }}
          />
          {watch('amount') ? (
            <p className="text-sm mt-2">
              معادل: {wordifyfa(watch('amount'))} تومان
            </p>
          ) : (
            <></>
          )}
        </div>
        <DateTimeInput
          label="تاریخ"
          required
          name="date"
          type="date"
          output="persianDate"
          control={control}
          rules={{ required: true }}
          mobileMode
        />
        <Textarea
          label="بابت"
          required
          className="col-span-full"
          {...register('description', {
            required: true,
            maxLength: {
              value: 150,
              message: 'حداکثر تعداد کاراکتر مجاز 150 حرف میباشد',
            },
          })}
          rows={6}
          error={errors.description}
        />
      </div>
      <div className="w-full fixed bottom-0 right-0 flex items-center justify-center p-3 z-10">
        <div className="max-w-3xl flex items-center justify-end gap-5 w-full bg-white p-3 rounded-md shadow-md border-t">
          <Link
            to={`${appointmentRoutes.accounting}?tab=${
              formType === 'income' ? 'incomes' : 'expenses'
            }`}
          >
            <Button variant="outline" size="lg">
              بازگشت
            </Button>
          </Link>
          <Button
            className="flex-1 max-w-40"
            size="lg"
            onClick={upsertAccountingHandler}
            isLoading={upsertIncomePending || upsertExpencePending}
          >
            {id ? 'بروزرسانی' : 'ثبت'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AccountingConfig;
