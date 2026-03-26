import { Dispatch, SetStateAction } from 'react';
import { Button } from '@/components/ui/button';
// import barChartGreenVector from '@/apps/appointment/assets/images/bar-chart-green.svg';
// import barChartRedVector from '@/apps/appointment/assets/images/bar-chart-red.svg';
// import barChartVector from '@/apps/appointment/assets/images/bar-chart.svg';
import pieChartVector from '@/apps/appointment/assets/images/pie-chart.svg';
import lineChartVector from '@/apps/appointment/assets/images/line-chart.svg';
import { ChartsReportType } from '@/apps/appointment/utils/types';

const SelectReportType = ({
  setReportType,
}: {
  setReportType: Dispatch<SetStateAction<ChartsReportType | undefined>>;
}) => {
  const reportTypeSelectHandler = (reportType: ChartsReportType) => {
    setReportType(reportType);
  };
  return (
    <div className="w-full py-3 flex flex-col items-center justify-center space-y-5">
      <p className="text-center font-bold text-lg">
        نوع دریافت گزارش را انتخاب نمایید:
      </p>
      <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 place-items-center">
        {/* <Button
          variant="outline"
          className="justify-between bg-primary/15 hover:bg-primary/20 text-gray-800 w-[250px] xs:w-[300px] h-20"
          onClick={() => reportTypeSelectHandler('dailyIncomes')}
        >
          <p className="text-base">گزارش روزانه درآمد</p>
          <img src={barChartGreenVector} className="size-[50px]" />
        </Button>
        <Button
          variant="outline"
          className="justify-between bg-primary/15 hover:bg-primary/20 text-gray-800 w-[250px] xs:w-[300px] h-20"
          onClick={() => reportTypeSelectHandler('dailyExpenses')}
        >
          <p className="text-base">گزارش روزانه هزینه</p>
          <img src={barChartRedVector} className="size-[50px] scale-x-[-1]" />
        </Button>
        <Button
          variant="outline"
          className="justify-between bg-primary/15 hover:bg-primary/20 text-gray-800 w-[250px] xs:w-[300px] h-20"
          onClick={() => reportTypeSelectHandler('dailyCombination')}
        >
          <p className="text-base">گزارش روزانه ترکیبی</p>
          <img src={barChartVector} className="size-[50px]" />
        </Button> */}
        <Button
          variant="outline"
          className="justify-between bg-primary/15 hover:bg-primary/20 text-gray-800 w-[250px] xs:w-[300px] h-20"
          onClick={() => reportTypeSelectHandler('yearlyMonthToMonth')}
        >
          <p className="text-base">گزارش ماه به ماه</p>
          <img src={lineChartVector} className="size-[50px]" />
        </Button>
        <Button
          variant="outline"
          className="justify-between bg-primary/15 hover:bg-primary/20 text-gray-800 w-[250px] xs:w-[300px] h-20"
          onClick={() => reportTypeSelectHandler('general')}
        >
          <p className="text-base">گزارش کلی</p>
          <img src={pieChartVector} className="size-[50px]" />
        </Button>
      </div>
    </div>
  );
};

export default SelectReportType;
