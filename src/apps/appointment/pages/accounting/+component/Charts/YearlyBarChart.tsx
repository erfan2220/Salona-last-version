import { useMemo, useState } from 'react';
import { XIcon } from 'lucide-react';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetYearlyReport } from '@/apps/appointment/services/Accounting';
import { Button } from '@/components/ui/button';
import toast from 'react-hot-toast';
import { Switch } from '@/components/ui/switch';
import { PERSIAN_MONTH_NAMES } from '@/utils/constants';
import { useIsMobile } from '@/hooks/useIsMobile';
import {
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Line,
  ComposedChart,
  Brush,
  Tooltip,
} from 'recharts';

const YearlyBarChart = ({
  year,
  onClose,
}: {
  year: string;
  onClose: () => void;
}) => {
  const isMobile = useIsMobile();
  const {
    data: yearlyReport,
    isLoading: yearlyReportLoading,
    error: yearlyReportError,
    isError: yearlyReportIsError,
    refetch: yearlyReportRefetch,
  } = useGetYearlyReport(year);
  const [visibility, setVisibility] = useState({
    expenses: true,
    income: true,
    netProfit: true,
  });
  const chartData = useMemo(() => {
    if (!yearlyReport) return [];
    return yearlyReport.monthly_data.map((item, index) => ({
      name: PERSIAN_MONTH_NAMES[index],
      income: item.total_income,
      expenses: item.total_expense,
      netProfit: item.net_profit,
    }));
  }, [yearlyReport]);

  const toggleVisibility = (key: string) => {
    const visibleCount = Object.values(visibility).filter(Boolean).length;
    const k = key as keyof typeof visibility;
    if (visibility[k] && visibleCount === 1)
      return toast.error('فعال بودن حداقل یک فیلتر الزامی می‌باشد');
    setVisibility((prev) => ({
      ...prev,
      [key]: !prev[k],
    }));
  };

  return (
    <div>
      {yearlyReportIsError ? (
        <ErrorComponentFallback
          error={yearlyReportError}
          refetch={yearlyReportRefetch}
        />
      ) : yearlyReportLoading ? (
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center gap-3">
          <Skeleton className="w-full h-24" />
          <Skeleton className="w-full h-72" />
        </div>
      ) : (
        <div className="w-full max-w-5xl mx-auto flex flex-col gap-3">
          <div className="relative flex items-center py-2 px-4 border rounded-lg shadow-sm cursor-pointer bg-gray-100 border-gray-400">
            <div className="flex flex-col flex-1 leading-7">
              <p>سال انتخاب شده:</p>
              <p>{year}</p>
            </div>
            <Button
              variant="outline"
              className="border-primary text-primary"
              onClick={onClose}
            >
              لغو فیلتر
              <XIcon />
            </Button>
          </div>
          <div className="flex flex-col items-center gap-5 justify-center mt-2">
            <p className="text-center font-bold text-lg">گزارش ماه به ماه</p>
            <div className="w-full flex flex-col py-3 px-4 space-y-2 border rounded-lg shadow-sm cursor-pointer bg-primary/5 border-primary/60">
              <div className="flex items-center gap-2">
                <div className="inline-block bg-green-600 size-5 rounded-lg"></div>
                <p className="flex-1">نمایش درآمد</p>
                <Switch
                  checked={visibility.income}
                  onCheckedChange={() => toggleVisibility('income')}
                />
              </div>
              <hr className="w-full" />
              <div className="flex items-center gap-2">
                <div className="inline-block bg-rose-500 size-5 rounded-lg"></div>
                <p className="flex-1">نمایش هزینه</p>
                <Switch
                  checked={visibility.expenses}
                  onCheckedChange={() => toggleVisibility('expenses')}
                />
              </div>
              <hr className="w-full" />
              <div className="flex items-center gap-2">
                <div className="inline-block bg-indigo-500 size-5 rounded-lg"></div>
                <p className="flex-1">نمایش سود/ضرر</p>
                <Switch
                  checked={visibility.netProfit}
                  onCheckedChange={() => toggleVisibility('netProfit')}
                />
              </div>
            </div>
            <ResponsiveContainer width="100%" height={500} className="mt-2">
              <ComposedChart data={chartData}>
                <defs>
                  <linearGradient
                    id="incomeGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#05DF72" stopOpacity={1} />
                    <stop offset="100%" stopColor="#016630" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient
                    id="expenseGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#FF6467" stopOpacity={1} />
                    <stop offset="100%" stopColor="#9F0712" stopOpacity={1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="name"
                  direction="ltr"
                  angle={-90}
                  textAnchor="end"
                  height={110}
                  className="text-xs md:text-sm"
                />
                <YAxis
                  direction="ltr"
                  className="text-sm"
                  tickFormatter={(value) => value.toLocaleString()}
                  width={75}
                  domain={[0, 'auto']}
                />
                {visibility.income && (
                  <Bar
                    dataKey="income"
                    name="درآمد"
                    fill="url(#incomeGradient)"
                    radius={10}
                  />
                )}
                {visibility.expenses && (
                  <Bar
                    dataKey="expenses"
                    name="هزینه"
                    fill="url(#expenseGradient)"
                    radius={10}
                  />
                )}
                {visibility.netProfit && (
                  <Line
                    name="سود/ضرر"
                    type="monotone"
                    dataKey="netProfit"
                    stroke="#615FFF"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                    activeDot={{ r: 6 }}
                  />
                )}
                <Tooltip
                  formatter={(value, name) => [value.toLocaleString(), name]}
                  labelFormatter={(label) => `ماه: ${label}`}
                />
                <Brush
                  className="-translate-x-[37px] -translate-y-5 text-sm md:text-base"
                  dataKey="name"
                  height={50}
                  stroke="hsl(var(--primary))"
                  startIndex={0}
                  endIndex={isMobile ? 2 : 11}
                  travellerWidth={8}
                  alwaysShowText
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default YearlyBarChart;
