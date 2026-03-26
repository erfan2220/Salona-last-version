import { useState } from 'react';
import { IRangeDates, ChartsReportType } from '@/apps/appointment/utils/types';
import SelectReportType from './SelectReportType';
import RangeDateSelector from '../RangeDateSelector';
import YearSelector from '../YearSelector';
import { Navigate } from 'react-router-dom';
import { appointmentRoutes } from '@/apps/appointment/routes';
import GeneralPieChart from './GeneralPieChart';
import YearlyBarChart from './YearlyBarChart';
// import WeekSelector from '../WeekSelector';

const Charts = () => {
  const [chartType, setChartType] = useState<ChartsReportType | undefined>();
  const [selectedDates, setSelectedDates] = useState<IRangeDates | undefined>();
  const [selectedYear, setSelectedYear] = useState<string | undefined>();
  if (!chartType) return <SelectReportType setReportType={setChartType} />;

  if (chartType === 'yearlyMonthToMonth') {
    if (!selectedYear) {
      return (
        <YearSelector
          setYear={setSelectedYear}
          onClose={() => setChartType(undefined)}
        />
      );
    }
    return (
      <YearlyBarChart
        year={selectedYear}
        onClose={() => {
          setSelectedYear(undefined);
          // setReportType(undefined);
        }}
      />
    );
  } else if (chartType === 'general') {
    if (!selectedDates) {
      return (
        <RangeDateSelector
          setDates={setSelectedDates}
          onClose={() => setChartType(undefined)}
        />
      );
    }
    return (
      <GeneralPieChart
        dates={selectedDates}
        onClose={() => {
          setSelectedDates(undefined);
          // setReportType(undefined);
        }}
      />
    );
  }
  //  else if (
  //   chartType === 'dailyIncomes' ||
  //   chartType === 'dailyExpenses' ||
  //   chartType === 'dailyCombination'
  // ) {
  //   if (!selectedDates) {
  //     return (
  //       <WeekSelector
  //         setDates={setSelectedDates}
  //         onClose={() => setChartType(undefined)}
  //       />
  //     );
  //   }
  //   <DailyBarChart
  //     reportType={reportType}
  //     dates={selectedDates}
  //     onClose={() => {
  //       setSelectedDates(undefined);
  //       setReportType(undefined);
  //     }}
  //   />
  // }

  return <Navigate to={appointmentRoutes.explore} />;
};

export default Charts;
