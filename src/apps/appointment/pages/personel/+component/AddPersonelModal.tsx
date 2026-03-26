import { useState } from 'react';
import { MinusIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { UseFormReturn } from 'react-hook-form';
import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { numberOnInputHandler } from '@/utils/fa-to-en-numbers';
import { MOBILE_REGEX_PATTERN, PHONE_REGEX_PATTERN } from '@/utils/constants';
import { Button } from '@/components/ui/button';
import { HoverTooltip } from '@/components/ui/tooltip';
import clubVector from '@appointment/assets/images/club.svg';
import aboutUsVector from '@appointment/assets/images/about-us.svg';
import { handleNotSupportedContactsError } from '@/apps/appointment/utils/contacts';
import { useSendRequestToPersonel } from '@/apps/appointment/services/Personel';

export type PersonelEntryType =
  | 'selectMode'
  | 'addSingle'
  | 'editMode'
  | 'addContacts'
  | undefined;

const AddPersonelModal = ({
  mode,
  useFormValues,
  onModeChange,
}: {
  mode: PersonelEntryType;
  useFormValues: UseFormReturn<{ phone_number: string }>;
  onModeChange: (newMode: PersonelEntryType) => void;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useFormValues;
  const {
    mutate: sendRequestToPersonel,
    isPending: sendRequestToPersonelPendig,
  } = useSendRequestToPersonel();
  const insertPersonelHandler = (phoneNumber: string) => {
    sendRequestToPersonel(
      {
        phone_number: phoneNumber,
      },
      {
        onSuccess: (response) => {
          if (response.status >= 200 && response.status < 300) {
            onModeChange(undefined);
          }
        },
      },
    );
  };
  const sendRequestToPersonelHandler = handleSubmit((data) => {
    insertPersonelHandler(data.phone_number);
  });
  const [importedContactPhoneNumber, setImportedContactPhoneNumber] = useState<
    string | null
  >(null);
  const importContactHandler = async () => {
    try {
      if ('contacts' in navigator && 'ContactsManager' in window) {
        const contacts: Array<{ tel: string[] }> =
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          await (navigator as any).contacts.select(['tel'], {
            multiple: false,
          });
        const firstContactFirstPhoneNumber = contacts[0]?.tel[0]?.replace(
          /\+98|\s+|-/g,
          (match) => (match === '+98' ? '0' : ''),
        );
        if (firstContactFirstPhoneNumber) {
          setImportedContactPhoneNumber(firstContactFirstPhoneNumber);
          onModeChange('addContacts');
        } else {
          toast.error(
            'هیچ مخاطبی انتخاب نشده‌است یا داده‌های وارد شده صحیح نمی‌باشند',
          );
        }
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
  const removeContactHandler = () => {
    setImportedContactPhoneNumber(null);
    onModeChange('selectMode');
  };
  const insertContactHandler = () => {
    if (importedContactPhoneNumber)
      insertPersonelHandler(importedContactPhoneNumber);
  };
  return (
    <Modal
      isOpen={!!mode}
      onClose={() => onModeChange(undefined)}
      size="sm"
      // title={
      //   watch('id') && mode === 'editMode' ? 'بروزرسانی پرسنل' : 'افزودن پرسنل'
      // }
      title="افزودن پرسنل"
      footer={
        mode === 'addContacts' ? (
          <Button
            className="rounded-full w-full"
            onClick={insertContactHandler}
            isLoading={sendRequestToPersonelPendig}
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
              onClick={importContactHandler}
            >
              <img src={clubVector} className="size-[80px] -mt-10" />
              <p className="text-base">از طریق مخاطبین</p>
            </Button>
          </div>
        ) : mode === 'addContacts' ? (
          <div className="space-y-5 py-2">
            <div className="relative w-full bg-gray-50 flex items-center justify-between p-2 pr-6 border border-gray-300 rounded-lg shadow-sm">
              <div className="flex flex-col gap-1">
                <p className="text-gray-500 text-right" dir="ltr">
                  {importedContactPhoneNumber}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <HoverTooltip label="پاک کردن">
                  <Button
                    onClick={removeContactHandler}
                    className="size-10 rounded-full bg-red-50"
                    variant="ghost"
                  >
                    <MinusIcon className="text-red-600" />
                  </Button>
                </HoverTooltip>
              </div>
            </div>
          </div>
        ) : (
          <form
            className="grid grid-cols-1 gap-5"
            onSubmit={sendRequestToPersonelHandler}
          >
            <Input
              label="شماره همراه پرسنل"
              required
              // type="number"
              inputMode="tel"
              // disabled={!!watch('id')}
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
              isLoading={sendRequestToPersonelPendig}
            >
              ثبت اطلاعات
            </Button>
          </form>
        )}
      </div>
    </Modal>
  );
};

export default AddPersonelModal;
