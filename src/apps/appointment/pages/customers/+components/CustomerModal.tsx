import { MinusIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { UseFormReturn } from 'react-hook-form';
import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { numberOnInputHandler } from '@/utils/fa-to-en-numbers';
import { MOBILE_REGEX_PATTERN, PHONE_REGEX_PATTERN } from '@/utils/constants';
import { Button } from '@/components/ui/button';
import { ICustomer } from '@appointment/utils/types';
import {
  useAddCustomer,
  useUpdateCustomer,
} from '@appointment/services/Customer';
import { useState } from 'react';
import { HoverTooltip } from '@/components/ui/tooltip';
import clubVector from '@appointment/assets/images/club.svg';
import aboutUsVector from '@appointment/assets/images/about-us.svg';
import { handleNotSupportedContactsError } from '@/apps/appointment/utils/contacts';

export type CustomerEntryType =
  | 'selectMode'
  | 'addSingle'
  | 'editMode'
  | 'addContacts'
  | undefined;

const CustomerModal = ({
  mode,
  useFormValues,
  onModeChange,
}: {
  mode: CustomerEntryType;
  useFormValues: UseFormReturn<ICustomer>;
  onModeChange: (newMode: CustomerEntryType) => void;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useFormValues;
  const { mutate: addCustomer, isPending: addCustomerPending } =
    useAddCustomer();
  const { mutate: updateCustomer, isPending: updateCustomerPending } =
    useUpdateCustomer();
  const upsertCustomerHandler = handleSubmit((data) => {
    if (data.id) {
      updateCustomer(
        {
          customerId: data.id,
          newName: data.name,
        },
        {
          onSuccess: (response) => {
            if (response.status >= 200 && response.status < 300) {
              onModeChange(undefined);
            }
          },
        },
      );
    } else {
      addCustomer([data], {
        onSuccess: (response) => {
          if (response.status >= 200 && response.status < 300) {
            onModeChange(undefined);
          }
        },
      });
    }
  });
  const [importedContacts, setImportedContacts] = useState<Array<ICustomer>>(
    [],
  );
  const importContactsHandler = async () => {
    try {
      if ('contacts' in navigator && 'ContactsManager' in window) {
        const contacts: Array<{ name: string[]; tel: string[] }> =
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          await (navigator as any).contacts.select(['name', 'tel'], {
            multiple: true,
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
          setImportedContacts(convertedContacts);
          onModeChange('addContacts');
        }
        // else {
        //   toast.error(
        //     'هیچ مخاطبی انتخاب نشده‌است یا داده‌های وارد شده صحیح نمی‌باشند',
        //   );
        // }
      } else {
        const errorType = handleNotSupportedContactsError();
        // Close modal only for alert type errors, keep it open for toast messages
        if (errorType === 'alert') onModeChange(undefined);
      }
    } catch (error) {
      toast.error('خطا در دسترسی به مخاطبین. لطفا مجددا تلاش نمایید');
      console.error('Error accessing contacts:', error);
    }
  };
  const removeContactHandler = (index: number) => {
    const newList = importedContacts.filter((_, i) => i !== index);
    setImportedContacts(newList);
    if (newList.length === 0) onModeChange('selectMode');
  };
  const upsertContactsHandler = () => {
    addCustomer(importedContacts, {
      onSuccess: (response) => {
        if (response.status >= 200 && response.status < 300) {
          onModeChange(undefined);
        }
      },
    });
  };
  return (
    <Modal
      isOpen={!!mode}
      onClose={() => onModeChange(undefined)}
      size="sm"
      title={
        watch('id') && mode === 'editMode' ? 'بروزرسانی مشترک' : 'افزودن مشترک'
      }
      footer={
        mode === 'addContacts' ? (
          <Button
            className="rounded-full w-full"
            onClick={upsertContactsHandler}
            isLoading={addCustomerPending}
          >
            ثبت اطلاعات
          </Button>
        ) : undefined
      }
      position={mode === 'addSingle' || mode === 'editMode' ? 'top' : undefined}
    >
      <div className="max-h-[60vh] overflow-auto py-3 px-5">
        {mode === 'selectMode' ? (
          <div className="flex items-center justify-center gap-5 my-5">
            <Button
              variant="outline"
              className="flex-col bg-primary/15 hover:bg-primary/20 gap-1 text-gray-800 w-36 h-[80px]"
              onClick={() => onModeChange('addSingle')}
            >
              <img src={aboutUsVector} className="size-[80px] -mt-10" />
              <p className="text-base">به صورت تکی</p>
            </Button>
            <Button
              variant="outline"
              className="flex-col bg-primary/15 hover:bg-primary/20 gap-1 text-gray-800 w-36 h-[80px]"
              onClick={importContactsHandler}
            >
              <img src={clubVector} className="size-[80px] -mt-10" />
              <p className="text-base">از طریق مخاطبین</p>
            </Button>
          </div>
        ) : mode === 'addContacts' ? (
          <div className="space-y-5 py-2">
            {importedContacts.map((customer, index) => (
              <div
                key={index}
                className="relative w-full bg-gray-50 flex items-center justify-between p-2 pr-6 border border-gray-300 rounded-lg shadow-sm"
              >
                <div className="absolute -top-2 -right-3 size-8 flex items-center justify-center bg-[#F5DFFF] border border-gray-300 rounded-full shadow-md">
                  {index + 1}
                </div>
                <div className="flex flex-col gap-1">
                  <p>{customer.name}</p>
                  <p className="text-gray-500 text-right" dir="ltr">
                    {customer.phone_number}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <HoverTooltip label="پاک کردن">
                    <Button
                      onClick={() => removeContactHandler(index)}
                      className="size-10 rounded-full bg-red-50"
                      variant="ghost"
                    >
                      <MinusIcon className="text-red-600" />
                    </Button>
                  </HoverTooltip>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <form
            className="grid grid-cols-1 gap-5"
            onSubmit={upsertCustomerHandler}
          >
            <Input
              label="نام مشترک"
              required
              {...register('name', {
                required: true,
                maxLength: {
                  value: 30,
                  message: 'حداکثر تعداد کاراکتر مجاز 30 حرف میباشد',
                },
              })}
              error={errors.name}
            />
            <Input
              label="شماره همراه مشترک"
              required
              // type="number"
              inputMode="tel"
              disabled={!!watch('id')}
              {...register('phone_number', {
                required: true,
                validate: (v) =>
                  MOBILE_REGEX_PATTERN.test(v) || PHONE_REGEX_PATTERN.test(v),
              })}
              error={errors.phone_number}
              onInput={numberOnInputHandler}
            />
            <br />
            <Button
              type="submit"
              className="w-full rounded-full"
              isLoading={addCustomerPending || updateCustomerPending}
            >
              ثبت اطلاعات
            </Button>
          </form>
        )}
      </div>
    </Modal>
  );
};

export default CustomerModal;
