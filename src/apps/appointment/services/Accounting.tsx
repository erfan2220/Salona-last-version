import { appointmentClient } from '@/utils/axios-interceptor';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { appointmentQueryKeys } from '@appointment/utils/queryKeys';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { IAccounting, IAccountingTransaction } from '@appointment/utils/types';
import { appointmentRoutes } from '@appointment/routes';
import toast from 'react-hot-toast';

export const useGetCombinationAccountingData = (requestBody?: {
  startDate: string;
  endDate: string;
}) => {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page') ?? '1';
  return useQuery({
    queryKey: [
      appointmentQueryKeys.ACCOUNTING,
      requestBody?.startDate,
      requestBody?.endDate,
      page,
    ],
    queryFn: async (): Promise<
      | {
          current_page: number;
          has_next: boolean;
          has_prev: boolean;
          pages: number;
          per_page: number;
          total: number;
          transactions: IAccountingTransaction[];
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(
        `/compare_incomes_expenses/${requestBody?.startDate}/${requestBody?.endDate}/${page}`,
      );
      return data;
    },
    enabled: !!requestBody,
  });
};
export const useDownloadTransactionsExcel = () => {
  return useMutation({
    mutationFn: async (requestBody?: { startDate: string; endDate: string }) =>
      await appointmentClient.get(
        `/download_transactions_excel/${requestBody?.startDate}/${requestBody?.endDate}`,
        {
          responseType: 'blob',
        },
      ),
    onSuccess: (response, variables) => {
      if (response.status >= 200 && response.status < 300) {
        const url = window.URL.createObjectURL(response.data);
        const a = document.createElement('a');
        a.href = url;
        a.download = `گزارش آمار_${variables?.startDate}_${variables?.endDate}.xlsx`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        toast.success(
          response.data.message ?? 'خروجی اکسل با موفقیت دریافت شد',
        );
      }
    },
  });
};
export const useGetAllIncomes = () => {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page') ?? '1';
  return useQuery({
    queryKey: [appointmentQueryKeys.ACCOUNTING, 'INCOME', page],
    queryFn: async (): Promise<
      | {
          current_page: number;
          has_next: boolean;
          has_prev: boolean;
          pages: number;
          per_page: number;
          total: number;
          incomes: IAccounting[];
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(`/get_all_incomes/${page}`);
      return data;
    },
  });
};
export const useGetIncomeById = (id?: string | number) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.ACCOUNTING, 'INCOME_SINGLE', id],
    queryFn: async (): Promise<IAccounting | undefined> => {
      const { data } = await appointmentClient.get(`/get_an_income/${id}`);
      return data;
    },
    enabled: !!id,
  });
};
export const useUpsertIncome = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (requestBody: IAccounting) => {
      if (requestBody.id) {
        return await appointmentClient.put(
          `/edit_an_income/${requestBody.id}`,
          requestBody,
        );
      }
      return await appointmentClient.post('/set_an_income', requestBody);
    },
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'درآمد با موفقیت ثبت گردید');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.ACCOUNTING],
        });
        navigate(`${appointmentRoutes.accounting}?tab=incomes`);
      }
    },
  });
};
export const useDeleteIncome = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) =>
      await appointmentClient.delete(`/delete_an_income/${id}`),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'درآمد با موفقیت حذف شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.ACCOUNTING],
        });
      }
    },
  });
};
export const useGetAllExpenses = () => {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page') ?? '1';
  return useQuery({
    queryKey: [appointmentQueryKeys.ACCOUNTING, 'EXPENSE', page],
    queryFn: async (): Promise<
      | {
          current_page: number;
          has_next: boolean;
          has_prev: boolean;
          pages: number;
          per_page: number;
          total: number;
          expenses: IAccounting[];
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(`/get_all_expenses/${page}`);
      return data;
    },
  });
};
export const useGetExpenseById = (id?: string | number) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.ACCOUNTING, 'EXPENSE_SINGLE', id],
    queryFn: async (): Promise<IAccounting | undefined> => {
      const { data } = await appointmentClient.get(`/get_an_expense/${id}`);
      return data;
    },
    enabled: !!id,
  });
};
export const useUpsertExpense = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (requestBody: IAccounting) => {
      if (requestBody.id) {
        return await appointmentClient.put(
          `/edit_an_expense/${requestBody.id}`,
          requestBody,
        );
      }
      return await appointmentClient.post('/set_an_expense', requestBody);
    },
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'هزینه با موفقیت ثبت گردید');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.ACCOUNTING],
        });
        navigate(`${appointmentRoutes.accounting}?tab=expenses`);
      }
    },
  });
};
export const useDeleteExpense = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) =>
      await appointmentClient.delete(`/delete_an_expense/${id}`),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'هزینه با موفقیت حذف شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.ACCOUNTING],
        });
      }
    },
  });
};
export const useGetTotalProfitBetweenDates = (requestBody?: {
  startDate: string;
  endDate: string;
}) => {
  return useQuery({
    queryKey: [
      appointmentQueryKeys.ACCOUNTING,
      'TOTAL_PROFIT',
      requestBody?.startDate,
      requestBody?.endDate,
    ],
    queryFn: async (): Promise<
      | {
          net_profit: number;
          total_expence: number;
          total_income: number;
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(
        `/get_net_profit_between_dates/${requestBody?.startDate}/${requestBody?.endDate}`,
      );
      return data;
    },
    enabled: !!requestBody,
  });
};
export const useGetDailyIncomes = (requestBody?: {
  startDate: string;
  endDate: string;
}) => {
  return useQuery({
    queryKey: [
      appointmentQueryKeys.ACCOUNTING,
      'DAILY_INCOME',
      requestBody?.startDate,
      requestBody?.endDate,
    ],
    queryFn: async (): Promise<
      | Array<{
          date: string;
          income: number;
        }>
      | undefined
    > => {
      const { data } = await appointmentClient.get(
        `/get_daily_incomes/${requestBody?.startDate}/${requestBody?.endDate}`,
      );
      return data;
    },
    enabled: !!requestBody,
  });
};
export const useGetDailyExpenses = (requestBody?: {
  startDate: string;
  endDate: string;
}) => {
  return useQuery({
    queryKey: [
      appointmentQueryKeys.ACCOUNTING,
      'DAILY_EXPENSE',
      requestBody?.startDate,
      requestBody?.endDate,
    ],
    queryFn: async (): Promise<
      | Array<{
          date: string;
          expense: number;
        }>
      | undefined
    > => {
      const { data } = await appointmentClient.get(
        `/get_daily_expenses/${requestBody?.startDate}/${requestBody?.endDate}`,
      );
      return data;
    },
    enabled: !!requestBody,
  });
};
export const useGetDailyCombinations = (requestBody?: {
  startDate: string;
  endDate: string;
}) => {
  return useQuery({
    queryKey: [
      appointmentQueryKeys.ACCOUNTING,
      'DAILY_COMBINATION',
      requestBody?.startDate,
      requestBody?.endDate,
    ],
    queryFn: async (): Promise<
      | Array<{
          date: string;
          income: number;
          expense: number;
        }>
      | undefined
    > => {
      const { data } = await appointmentClient.get(
        `/get_daily_income_and_expense/${requestBody?.startDate}/${requestBody?.endDate}`,
      );
      return data;
    },
    enabled: !!requestBody,
  });
};
export const useGetYearlyReport = (shamsiYear?: string) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.ACCOUNTING, 'YEARLY_REPORT', shamsiYear],
    queryFn: async (): Promise<
      | {
          monthly_data: Array<{
            month: number;
            net_profit: number;
            total_expense: number;
            total_income: number;
          }>;
          year: number;
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(
        `/get_yearly_report/${shamsiYear}`,
      );
      return data;
    },
    enabled: !!shamsiYear,
  });
};
