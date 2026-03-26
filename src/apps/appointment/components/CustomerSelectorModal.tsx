import CustomerSearch from '@/apps/appointment/components/CustomerSearch';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetAllCustomers } from '@appointment/services/Customer';
import { ICustomer } from '@appointment/utils/types';
import { ContactIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import club from '@appointment/assets/images/club.svg';
import support from '@appointment/assets/images/support.svg';
import { toast } from 'react-hot-toast';
import { handleNotSupportedContactsError } from '@/apps/appointment/utils/contacts';

type CustomerSelectType = 'selectMode' | 'customers' | 'contacts' | undefined;

interface Props {
  defaultMode?: CustomerSelectType;
  onCustomerSelect: (customer: ICustomer) => void;
}

const CustomerSelectorModal = ({ defaultMode, onCustomerSelect }: Props) => {
  const [modalMode, setModalMode] = useState<CustomerSelectType>(undefined);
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
  const selectContactHandler = async () => {
    try {
      if ('contacts' in navigator && 'ContactsManager' in window) {
        const contacts: Array<{ name: string[]; tel: string[] }> =
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          await (navigator as any).contacts.select(['name', 'tel'], {
            multiple: false,
          });
        const convertedContacts = contacts.flatMap((contact) =>
          contact.tel.map((phoneNumber) => ({
            name: contact.name[0],
            phone_number: phoneNumber.replace(/\+98|\s+|-/g, (match) =>
              match === '+98' ? '0' : '',
            ),
          })),
        );
        if (convertedContacts.length > 0) {
          const first = convertedContacts[0];
          onCustomerSelect(first);
          setModalMode(undefined);
        }
        // else {
        //   toast.error(
        //     'هیچ مخاطبی انتخاب نشده‌است یا داده‌های وارد شده صحیح نمی‌باشند',
        //   );
        // }
      } else {
        const errorType = handleNotSupportedContactsError();
        // Close modal only for alert type errors, keep it open for toast messages
        if (errorType === 'alert') setModalMode(undefined);
      }
    } catch (error) {
      toast.error('خطا در دسترسی به مخاطبین. لطفا مجددا تلاش نمایید');
      console.error('Error accessing contacts:', error);
    }
  };
  return (
    <>
      <button
        className="min-w-32 active:scale-95 flex items-center justify-center flex-col gap-5 bg-primary/15 hover:bg-primary/20 transition-all w-fit rounded-md shadow-md px-5 py-3 cursor-pointer"
        onClick={() => setModalMode(defaultMode ?? 'selectMode')}
      >
        <ContactIcon className="size-10" strokeWidth={1} />
        <p>انتخاب مشتری</p>
      </button>
      <Modal
        isOpen={!!modalMode}
        onClose={() => setModalMode(undefined)}
        size="sm"
        title="انتخاب مشتری"
      >
        {modalMode === 'selectMode' ? (
          <div className="flex items-center justify-center gap-5 my-5">
            <Button
              variant="outline"
              className="flex-col bg-primary/15 hover:bg-primary/20 gap-1 text-gray-800 w-36 h-[80px]"
              onClick={() => setModalMode('customers')}
            >
              <img src={support} className="size-[80px] -mt-10" />
              <p className="text-base">از باشگاه مشتریان</p>
            </Button>
            <Button
              variant="outline"
              className="flex-col bg-primary/15 hover:bg-primary/20 gap-2 text-gray-800 w-36 h-[80px]"
              onClick={selectContactHandler}
            >
              <img src={club} className="size-[70px] -mt-10" />
              <p className="text-base">از مخاطبین</p>
            </Button>
          </div>
        ) : modalMode === 'customers' ? (
          <div className="max-h-[60vh] overflow-auto py-3 px-5 space-y-5">
            <CustomerSearch setSearchKey={setSearchKey} />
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
                {filteredCustomersData.map((customer, index) => (
                  <div
                    key={index}
                    className="relative bg-white shadow shadow-primary/50 border border-primary rounded-l-2xl rounded-r-sm w-full flex flex-col py-2 pr-6 cursor-pointer"
                    onClick={() => {
                      onCustomerSelect(customer);
                      setModalMode(undefined);
                      setSearchKey('');
                    }}
                  >
                    <div className="absolute -top-2 -right-2 size-6 text-sm rounded-full bg-white text-primary border-2 border-primary flex items-center justify-center me-10">
                      {index + 1}
                    </div>
                    <div className="w-full flex gap-2 items-center justify-center">
                      <div className="flex-1 text-sm">
                        <p className="whitespace-nowrap text-gray-800 mb-0.5">
                          {customer.name}
                        </p>
                        <p className="text-gray-500">{customer.phone_number}</p>
                      </div>
                    </div>
                    <div className="parallelogram w-1/2 h-8 bg-primary/10 mr-auto z-[1] absolute bottom-2 left-2"></div>
                  </div>
                ))}
              </>
            ) : searchKey ? (
              <div className="text-center flex items-center justify-center flex-col py-16 gap-5">
                <p className="text-gray-500">
                  مشتری مورد نظر با کلید جست‌وجو شده یافت نشد!
                </p>
              </div>
            ) : (
              <div className="text-center flex items-center justify-center flex-col py-20 gap-5">
                <p>
                  لیست مشتریان شما خالی میباشد. برای افزودن مشتری جدید به باشگاه
                  مشتریان مراجعه نمایید.
                </p>
              </div>
            )}
          </div>
        ) : (
          <></>
        )}
      </Modal>
    </>
  );
};

export default CustomerSelectorModal;
