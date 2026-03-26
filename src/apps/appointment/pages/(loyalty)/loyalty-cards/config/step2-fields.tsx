import { UseFormReturn } from 'react-hook-form';
import { ICustomer, ILoyaltyCardDTO } from '@/apps/appointment/utils/types';
import { Textarea } from '@/components/ui/textarea';
import CustomerSelectorModal from '@/apps/appointment/components/CustomerSelectorModal';
import IncreaseDecreaseNumber from '@/components/ui/increase-decrease-number';
import { CircleHelpIcon } from 'lucide-react';

type Props = {
  useFormValues: UseFormReturn<ILoyaltyCardDTO, unknown, undefined>;
  selectedCustomerName: string;
  setSelectedCustomerName: React.Dispatch<React.SetStateAction<string>>;
};

const Step2Fields = ({
  useFormValues,
  selectedCustomerName,
  setSelectedCustomerName,
}: Props) => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormValues;
  const onCustomerSelect = (customer: ICustomer) => {
    setValue('customer_id', customer?.id || '');
    setSelectedCustomerName(customer.name);
  };

  return (
    <div className="container mx-auto grid grid-cols-2 place-items-center gap-6 mt-8 mb-28">
      <div className="w-full col-span-full flex items-center gap-8 border-b-2 pb-8">
        <div className="flex-1 flex flex-col gap-2">
          <p>نام مشتری</p>
          <div className="bg-primary/15 p-3 text-center rounded-md text-sm break-word border">
            {selectedCustomerName || 'انتخاب نشده'}
          </div>
        </div>
        <CustomerSelectorModal
          defaultMode="customers"
          onCustomerSelect={onCustomerSelect}
        />
      </div>
      <IncreaseDecreaseNumber
        label="پیش‌بینی تعداد حضور‌"
        value={watch('predicted_number_of_visits')}
        min={watch('primary_number_of_visits') + 1}
        max={10}
        onChange={(newValue: number) =>
          setValue('predicted_number_of_visits', newValue)
        }
      />
      <IncreaseDecreaseNumber
        label="هدیه اولیه"
        value={watch('primary_number_of_visits')}
        min={0}
        max={watch('predicted_number_of_visits') - 1}
        onChange={(newValue: number) =>
          setValue('primary_number_of_visits', newValue)
        }
      />
      <div className="col-span-full w-full -mt-2 md:text-center">
        <p className="text-sm flex-1">
          <CircleHelpIcon className="size-5 text-gray-500 inline me-1" />
          هدیه اولیه می‌بایست کمتر از پیش‌بینی تعداد حضور باشد.
        </p>
      </div>
      <Textarea
        label="جایزه"
        tooltip="در این بخش، هدیه یا تخفیفی که کاربر پس از تکمیل کارت وفاداری دریافت می‌کند نوشته خواهد شد."
        placeholder="(مثال: یک جلسه اصلاح رایگان)"
        required
        className="col-span-2"
        {...register('description_of_discount', {
          required: true,
          maxLength: {
            value: 150,
            message: 'حداکثر تعداد کاراکتر مجاز 150 حرف میباشد',
          },
        })}
        rows={6}
        error={errors.description_of_discount}
      />
      <Textarea
        label="توضیحات اضافی (اختیاری)"
        tooltip="این بخش مربوط به شما و صرفا برای توضیحات اضافی می‌باشد و کاربر آن را نخواهد دید."
        placeholder="(مثال: تخفیف‌ها فقط تا آخر فصل بهار هستند.)"
        className="col-span-2"
        {...register('extera_description', {
          maxLength: {
            value: 150,
            message: 'حداکثر تعداد کاراکتر مجاز 150 حرف میباشد',
          },
        })}
        rows={6}
        error={errors.extera_description}
      />
    </div>
  );
};

export default Step2Fields;
