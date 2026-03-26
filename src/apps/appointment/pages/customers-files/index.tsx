import { useMemo, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { useGetAllCustomers } from '@appointment/services/Customer';
import { Button } from '@/components/ui/button';
import { BookOpenCheckIcon, BookUserIcon, SquarePenIcon } from 'lucide-react';
import { HoverTooltip } from '@/components/ui/tooltip';
import userAttachedVector from '@appointment/assets/images/user-attached-file.svg';
import CustomerSearch from '@appointment/components/CustomerSearch';
import { ICustomer } from '@appointment/utils/types';
import { useForm } from 'react-hook-form';
import CustomerInfoDrawer from './+components/CustomerInfoDrawer';
import CustomerAppointmentsDrawer from '@appointment/components/CustomerAppointmentsDrawer';
import { formatPersianDate } from '@/utils/date-time';
import userCardBanner from '@appointment/assets/images/user-card-banner.svg';

const initialCustomer: ICustomer = {
  name: '',
  phone_number: '',
  customer_date_of_birth: '',
  description: '',
};
const CustomerFiles = () => {
  const [selectedCustomerPhoneNumber, setSelectedCustomerPhoneNumber] =
    useState<string | undefined>();
  // ============================================
  // ================= READ =====================
  // ============================================
  const [searchKey, setSearchKey] = useState('');
  const { data, isLoading, error, isError, refetch } = useGetAllCustomers();
  const filteredCustomersData = useMemo(() => {
    if (data?.customers) {
      return data.customers.filter(
        (c) => c.name.includes(searchKey) || c.phone_number.includes(searchKey),
      );
    }
    return [];
  }, [data, searchKey]);
  // ============================================
  const useFormValues = useForm({ defaultValues: initialCustomer });
  const { reset, watch } = useFormValues;
  // ============================================
  return (
    <div className="min-h-screen">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          پرونده مشتریان
        </p>
      </div>
      <div className="max-w-[768px] mx-auto p-5 space-y-3">
        <img
          src={userAttachedVector}
          className="w-52 lg:w-64 h-auto min-h-48 mx-auto -translate-y-20 -mb-16"
        />
        {data?.customers && data?.customers?.length > 0 && (
          <CustomerSearch
            setSearchKey={setSearchKey}
            buttonWrapperClassName="mb-3"
          />
        )}
        {isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : isLoading ? (
          <div className="flex flex-col gap-2">
            {new Array(10).fill('').map((_, index) => (
              <Skeleton key={index} className="w-full h-20" />
            ))}
          </div>
        ) : filteredCustomersData.length > 0 ? (
          <>
            {searchKey && (
              <p className="text-sm">
                نتایج جست‌وجو برای: <b>{searchKey}</b>
              </p>
            )}
            <br />
            <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-8">
              {filteredCustomersData.map((customer, index) => (
                <div
                  key={index}
                  className="bg-white shadow shadow-primary/50 border rounded-l-2xl rounded-r-sm w-full flex flex-col pb-2 px-3"
                >
                  <div className="relative w-[85%] xs:w-[90%] z-[2] -ms-7 -mb-2">
                    <img src={userCardBanner} className="w-full" />
                    <div className="absolute -top-3 right-3 size-7 text-sm rounded-full bg-white text-primary font-bold border-2 border-primary flex items-center justify-center me-10">
                      {index + 1}
                    </div>
                    <div className="flex gap-2 pr-10 items-center justify-center w-full absolute top-1/2 -translate-y-1/2 -mt-1 left-3">
                      <div className="flex-1">
                        <p className="whitespace-nowrap font-bold text-gray-800 mb-0.5">
                          {customer.name}
                        </p>
                        <p className="text-gray-500 text-sm">
                          {customer.phone_number}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="parallelogram w-1/2 h-8 bg-primary/10 mr-auto -mt-12 z-[1]"></div>
                  <div className="flex items-end justify-end gap-3 w-1/2 mr-auto mb-2 -mt-10 z-[3]">
                    <HoverTooltip label="تکمیل اطلاعات">
                      <Button
                        className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA]"
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          reset(customer);
                        }}
                      >
                        <SquarePenIcon className="text-white" />
                      </Button>
                    </HoverTooltip>
                    <HoverTooltip label="نوبت‌های مشتری">
                      <Button
                        onClick={() => {
                          setSelectedCustomerPhoneNumber(customer.phone_number);
                        }}
                        className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA]"
                        variant="ghost"
                        size="icon"
                      >
                        <BookOpenCheckIcon className="text-white" />
                      </Button>
                    </HoverTooltip>
                  </div>
                  <div className="flex mt-5 mb-2">
                    <div className="parallelogram w-full h-8 bg-primary/10 px-16 text-sm text-center flex items-center gap-2 justify-center">
                      <b>تاریخ تولد: </b>
                      {customer.customer_date_of_birth
                        ? formatPersianDate(customer.customer_date_of_birth)
                        : 'وارد نشده'}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 my-2">
                    <b>توضیحات: </b> {customer.description || 'وارد نشده'}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : searchKey ? (
          <div className="text-center flex items-center justify-center flex-col py-16 gap-5">
            <p className="text-gray-500">
              مشتری مورد نظر با کلید جست‌وجو شده یافت نشد!
            </p>
          </div>
        ) : (
          <div className="text-center flex items-center justify-center flex-col py-5 gap-5">
            <BookUserIcon className="size-24 text-gray-300" />
            <p className="text-gray-500">لیست مشتریان شما خالی میباشد.</p>
          </div>
        )}
      </div>
      <CustomerInfoDrawer
        isOpen={!!watch('id')}
        onClose={() => reset(initialCustomer)}
        useFormValues={useFormValues}
      />
      <CustomerAppointmentsDrawer
        selectedCustomerPhoneNumber={selectedCustomerPhoneNumber}
        onClose={() => setSelectedCustomerPhoneNumber(undefined)}
      />
    </div>
  );
};

export default CustomerFiles;
