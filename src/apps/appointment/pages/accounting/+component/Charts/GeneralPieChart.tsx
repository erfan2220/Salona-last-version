import { useMemo } from 'react';
import { XIcon } from 'lucide-react';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetTotalProfitBetweenDates } from '@appointment/services/Accounting';
import { Button } from '@/components/ui/button';
import { formatPersianDate } from '@/utils/date-time';
import { PieChart, Pie, Cell, Label, ResponsiveContainer } from 'recharts';
import { IRangeDates } from '@appointment/utils/types';

const GradientColors = ['url(#incomeGradient)', 'url(#expenseGradient)'];

const GeneralPieChart = ({
  dates,
  onClose,
}: {
  dates: IRangeDates;
  onClose: () => void;
}) => {
  // ============================================
  // ================ READ ======================
  // ============================================
  const { data, isLoading, error, isError, refetch } =
    useGetTotalProfitBetweenDates(dates);
  const pieChartData = useMemo(
    () =>
      data
        ? [
            { name: 'درآمد', value: data.total_income },
            { name: 'هزینه', value: data.total_expence },
          ]
        : [],
    [data],
  );
  const netProfit = data?.net_profit ?? 0;
  // ============================================
  return (
    <div>
      {isError ? (
        <ErrorComponentFallback error={error} refetch={refetch} />
      ) : isLoading ? (
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center gap-3">
          <Skeleton className="w-full h-24" />
          <Skeleton className="size-64 rounded-full" />
          <Skeleton className="w-full h-24" />
        </div>
      ) : (
        <div className="w-full max-w-5xl mx-auto flex flex-col gap-3">
          <div className="relative flex items-center py-2 px-4 border rounded-lg shadow-sm cursor-pointer bg-gray-100 border-gray-400">
            <div className="flex flex-col flex-1 leading-7">
              <p>بازه انتخاب شده:</p>
              <p>
                از<b> {formatPersianDate(dates.startDate)}</b>
              </p>
              <p>
                تا<b> {formatPersianDate(dates.endDate)}</b>
              </p>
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
          <div className="flex items-center justify-center overflow-hidden">
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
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
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius="70%"
                  outerRadius="100%"
                  paddingAngle={1}
                  dataKey="value"
                  nameKey="name"
                >
                  {pieChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={GradientColors[index]} />
                  ))}
                  <Label
                    content={({ viewBox }) => {
                      if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                        return (
                          <text
                            x={viewBox.cx}
                            y={viewBox.cy}
                            textAnchor="middle"
                            dominantBaseline="middle"
                          >
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy || 0) - 20}
                              className={`text-3xl font-bold ${
                                netProfit === 0
                                  ? 'fill-gray-800'
                                  : netProfit > 0
                                  ? 'fill-green-600'
                                  : 'fill-rose-500'
                              }`}
                            >
                              {netProfit === 0
                                ? 'مجموع'
                                : netProfit > 0
                                ? 'سود'
                                : 'ضرر'}
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy || 0) + 20}
                              className={`text-xl font-bold ${
                                netProfit === 0
                                  ? 'fill-gray-800'
                                  : netProfit > 0
                                  ? 'fill-green-600'
                                  : 'fill-rose-500'
                              }`}
                            >
                              {netProfit >= 0
                                ? netProfit.toLocaleString()
                                : (netProfit * -1).toLocaleString()}{' '}
                              تومان
                            </tspan>
                          </text>
                        );
                      }
                    }}
                  />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          {data && (
            <div className="relative flex flex-col items-center text-center py-3 px-4 space-y-2 border rounded-lg shadow-sm cursor-pointer bg-primary/5 border-primary/60">
              <p className='text-lg'>
                <b className="text-green-600">درآمد:</b>{' '}
                <span>{data.total_income.toLocaleString() ?? 0} تومان</span>
              </p>
              <hr className="w-full" />
              <p className='text-lg'>
                <b className="text-rose-500">هزینه:</b>{' '}
                <span>{data.total_expence.toLocaleString() ?? 0} تومان</span>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GeneralPieChart;
