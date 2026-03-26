import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import onlineBankingVector from '@appointment/assets/images/online-banking.svg';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Incomes from './+component/Incomes';
import Expenses from './+component/Expenses';
import Charts from './+component/Charts';
import Statistics from './+component/Statistics';

type AccountingTabs = 'incomes' | 'expenses' | 'statistics' | 'charts';

const Accounting = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<AccountingTabs>(
    (searchParams.get('tab') as AccountingTabs) ?? 'incomes',
  );
  return (
    <div className="min-h-screen">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          حسابداری
        </p>
      </div>
      <img
        src={onlineBankingVector}
        className="w-52 lg:w-64 h-auto mx-auto -translate-y-16 -mb-16"
      />
      <div className="max-w-[768px] mx-auto px-3 py-5 md:px-5 space-y-5 text-justify md:text-right leading-8">
        <Tabs
          dir="rtl"
          className="w-full flex-1 flex flex-col z-10"
          value={activeTab}
          // Remove page to seprate pagination on each tab
          onValueChange={(v) => {
            setActiveTab(v as AccountingTabs);
            setSearchParams({});
          }}
        >
          <TabsList className="w-full gap-2">
            <TabsTrigger
              value="incomes"
              className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
            >
              درآمدها
            </TabsTrigger>
            <TabsTrigger
              value="expenses"
              className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
            >
              هزینه‌ها
            </TabsTrigger>
            <TabsTrigger
              value="statistics"
              className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
            >
              آمار
            </TabsTrigger>
            <TabsTrigger
              value="charts"
              className="flex-1 sm:flex-none rounded-md text-base border data-[state=active]:border-primary/50"
            >
              نمودار
            </TabsTrigger>
          </TabsList>
          <TabsContent value="incomes" className="flex-1 py-5">
            <Incomes />
          </TabsContent>
          <TabsContent value="expenses" className="flex-1 py-5">
            <Expenses />
          </TabsContent>
          <TabsContent value="statistics" className="flex-1 py-5">
            <Statistics />
          </TabsContent>
          <TabsContent value="charts" className="flex-1 py-5">
            <Charts />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Accounting;
