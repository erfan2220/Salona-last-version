import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { appointmentRoutes } from '../routes';
import { Button } from '@/components/ui/button';
import { CheckIcon, MinusIcon, UserRoundIcon } from 'lucide-react';
import CustomerSearch from './CustomerSearch';
import { useGetAllCustomers } from '../services/Customer';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/utils/cn';

type Props = {
  selectedCustomerIds: number[];
  onChangeIds: (newIds: number[]) => void;
};

const CustomerSelectorList = ({ selectedCustomerIds, onChangeIds }: Props) => {
  // ============================================
  // ================= READ =====================
  // ============================================
  const [searchKey, setSearchKey] = useState('');
  const {
    data: customersData,
    isLoading: customersDataLoading,
    error: customersDataError,
    isError: customersDataIsError,
    refetch: customersDataRefetch,
  } = useGetAllCustomers();
  const filteredCustomersData = useMemo(() => {
    if (customersData?.customers) {
      return customersData.customers.filter(
        (c) => c.name.includes(searchKey) || c.phone_number.includes(searchKey),
      );
    }
    return [];
  }, [customersData, searchKey]);
  const allCustomerIds: number[] = useMemo(() => {
    if (customersData?.customers)
      return customersData.customers
        .filter((item) => Boolean(item.id))
        .map((item) => item.id) as number[];
    return [];
  }, [customersData]);
  // ============================================

  const allChecked = useMemo(
    () => allCustomerIds.every((value) => selectedCustomerIds.includes(value)),
    [allCustomerIds, selectedCustomerIds],
  );
  const isIndeterminate = useMemo(
    () => selectedCustomerIds.length > 0 && !allChecked,
    [selectedCustomerIds, allChecked],
  );
  const selectAllCustomers = () => {
    onChangeIds(allCustomerIds);
  };
  const deSelectCustomers = () => {
    onChangeIds([]);
  };
  const toggleCustomer = (customerId?: number) => {
    if (!customerId) return;
    // const prevValues = getValues('customer_ids');
    const findedItem = selectedCustomerIds.find((id) => id === customerId);
    let newValues = [];
    if (findedItem)
      newValues = selectedCustomerIds.filter((id) => id !== customerId);
    else newValues = [...selectedCustomerIds, customerId];
    onChangeIds(newValues);
  };

  return (
    <fieldset className="w-full relative border shadow-sm px-3 py-5 rounded-sm">
      <legend className="text-lg font-bold bg-white px-10">
        انتخاب مشتریان
      </legend>
      <div className="flex flex-col gap-3">
        <CustomerSearch
          setSearchKey={setSearchKey}
          buttonWrapperClassName="mb-3 [&>button]:absolute [&>button]:-top-2 [&>button]:left-2"
          inputWrapperClassName="w-full"
        />
        {customersDataIsError ? (
          <ErrorComponentFallback
            error={customersDataError}
            refetch={customersDataRefetch}
          />
        ) : customersDataLoading ? (
          <div className="flex flex-col gap-2">
            {new Array(10).fill('').map((_, index) => (
              <Skeleton key={index} className="w-full h-20" />
            ))}
          </div>
        ) : filteredCustomersData.length > 0 ? (
          <>
            {searchKey ? (
              <p className="text-sm mb-2">
                نتایج جست‌وجو برای: <b>{searchKey}</b>
              </p>
            ) : (
              <div
                className={cn(
                  'relative bg-white shadow shadow-primary/50 border rounded-xl w-full flex items-center justify-start gap-3 p-3 mb-2 cursor-pointer',
                  allChecked && 'bg-primary/10 border-primary',
                )}
                onClick={() => {
                  if (allChecked) deSelectCustomers();
                  else selectAllCustomers();
                }}
              >
                {allChecked ? (
                  <>
                    <div className="size-5 flex items-center justify-center bg-gray-100 shadow-sm border border-primary rounded-sm">
                      <CheckIcon className="text-primary" />
                    </div>
                    <p className="text-sm">لغو انتخاب همه</p>
                  </>
                ) : isIndeterminate ? (
                  <>
                    <div className="size-5 flex items-center justify-center bg-gray-100 shadow-sm border border-primary rounded-sm">
                      <MinusIcon className="text-primary" />
                    </div>
                    <p className="text-sm">انتخاب همه</p>
                  </>
                ) : (
                  <>
                    <div className="size-5 bg-gray-100 shadow-sm border border-gray-400 rounded-sm"></div>
                    <p className="text-sm">انتخاب همه</p>
                  </>
                )}
              </div>
            )}
            <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredCustomersData.map((customer, index) => {
                const isChecked = customer.id
                  ? selectedCustomerIds.includes(customer.id)
                  : false;
                return (
                  <div
                    key={index}
                    className={cn(
                      'relative bg-white shadow shadow-primary/50 border rounded-l-2xl rounded-r-sm w-full flex flex-col py-2 pr-6 cursor-pointer',
                      isChecked && 'bg-primary/5 border-primary',
                    )}
                    onClick={() => toggleCustomer(customer.id)}
                  >
                    <div className="absolute -top-2 -right-2 size-6 text-sm rounded-full bg-white text-primary border-2 border-primary flex items-center justify-center me-10">
                      {index + 1}
                    </div>
                    <div className="w-full flex items-center">
                      <div className="flex gap-2 items-center justify-center">
                        <div className="flex-1 text-sm">
                          <p className="whitespace-nowrap text-gray-800 mb-0.5">
                            {customer.name}
                          </p>
                          <p className="text-gray-500">
                            {customer.phone_number}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-center gap-3 w-1/4 mr-auto z-[3]">
                        {isChecked ? (
                          <div className="size-6 flex items-center justify-center bg-gray-100 shadow-sm border border-primary rounded-sm">
                            <CheckIcon className="text-primary" />
                          </div>
                        ) : (
                          <div className="size-6 bg-gray-100 shadow-sm border border-primary rounded-sm"></div>
                        )}
                      </div>
                    </div>
                    {isChecked && (
                      <div className="parallelogram w-1/2 h-8 bg-primary/10 mr-auto z-[1] absolute bottom-2 left-2"></div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        ) : searchKey ? (
          <div className="text-center flex items-center justify-center flex-col py-20 gap-5">
            <p>مشتری مورد نظر با کلید جست‌وجو شده یافت نشد!</p>
          </div>
        ) : (
          <div className="text-center flex items-center justify-center flex-col py-20 gap-5">
            <p>
              لیست مشتریان شما خالی میباشد. برای افزودن مشترک جدید به بخش باشگاه
              مشتریان مراجعه نمایید.
            </p>
            <Link to={appointmentRoutes.customers}>
              <Button>
                باشگاه مشتریان
                <UserRoundIcon />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </fieldset>
  );
};

export default CustomerSelectorList;
