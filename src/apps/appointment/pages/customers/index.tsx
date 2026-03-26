import { useMemo, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import {
  useDeleteCustomer,
  useGetAllCustomers,
} from '@appointment/services/Customer';
import { Alert } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import {
  BookUserIcon,
  PhoneCallIcon,
  SquarePenIcon,
  Trash2Icon,
  UserPlusIcon,
} from 'lucide-react';
import { HoverTooltip } from '@/components/ui/tooltip';
import clubVector from '@appointment/assets/images/club.svg';
import CustomerSearch from '@appointment/components/CustomerSearch';
import { ICustomer } from '@appointment/utils/types';
import { useForm } from 'react-hook-form';
import CustomerModal, { CustomerEntryType } from './+components/CustomerModal';
import userCardBanner from '@appointment/assets/images/user-card-banner.svg';

const initialCustomer: ICustomer = {
  name: '',
  phone_number: '',
};
const Customers = () => {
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
  // ================== ADD =====================
  // ============================================
  const [customerModalMode, setCustomerModalMode] =
    useState<CustomerEntryType>(undefined);
  const useFormValues = useForm({ defaultValues: initialCustomer });
  const { reset } = useFormValues;
  // ============================================
  // ================ DELETE ====================
  // ============================================
  const { mutate: deleteCustomer } = useDeleteCustomer();
  const deleteCustomerHandler = (customerId?: number) => {
    if (!customerId) return;
    Alert.fire({
      text: 'آیا از حذف این مشتری اطمینان دارید؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed) deleteCustomer(customerId);
    });
  };
  // ============================================
  return (
    <div className="min-h-screen">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          باشگاه مشتریان
        </p>
      </div>
      <div className="max-w-[768px] mx-auto p-5 space-y-3">
        <img
          src={clubVector}
          className="w-52 lg:w-64 h-auto min-h-48 mx-auto -translate-y-20 -mb-16"
        />
        {data?.customers && data?.customers?.length > 0 && (
          <>
            <div className="flex items-center justify-end">
              <Button
                onClick={() => {
                  reset(initialCustomer);
                  setCustomerModalMode('selectMode');
                }}
              >
                افزودن مشترک جدید <UserPlusIcon />
              </Button>
            </div>
            <CustomerSearch
              setSearchKey={setSearchKey}
              buttonWrapperClassName="mb-3"
            />
          </>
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
                  <div className="relative w-[85%] xs:w-[90%] z-[2] -ms-7">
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
                    <HoverTooltip label="تماس">
                      <a
                        className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA] size-9 flex items-center justify-center"
                        href={`tel:${customer.phone_number}`}
                      >
                        <PhoneCallIcon className="text-white size-4" />
                      </a>
                    </HoverTooltip>
                    <HoverTooltip label="ویرایش">
                      <Button
                        className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA]"
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          reset(customer);
                          setCustomerModalMode('editMode');
                        }}
                      >
                        <SquarePenIcon className="text-white" />
                      </Button>
                    </HoverTooltip>
                    <HoverTooltip label="حذف">
                      <Button
                        onClick={() => deleteCustomerHandler(customer.id)}
                        className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA]"
                        variant="ghost"
                        size="icon"
                      >
                        <Trash2Icon className="text-white" />
                      </Button>
                    </HoverTooltip>
                  </div>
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
            <p className="text-gray-500">
              لیست مشتریان شما خالی میباشد. برای افزودن مشترک جدید روی دکمه زیر
              کلیک نمایید.
            </p>
            <Button
              onClick={() => {
                reset(initialCustomer);
                setCustomerModalMode('selectMode');
              }}
            >
              افزودن مشترک جدید <UserPlusIcon />
            </Button>
          </div>
        )}
      </div>
      <CustomerModal
        mode={customerModalMode}
        onModeChange={setCustomerModalMode}
        useFormValues={useFormValues}
      />
    </div>
  );
};

export default Customers;
