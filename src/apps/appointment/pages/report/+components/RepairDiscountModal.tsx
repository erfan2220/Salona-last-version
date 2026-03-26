import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { IRepair } from '@appointment/utils/types';
import { useForm } from 'react-hook-form';
import {
  farsiDigitsConverter,
  numberOnInputHandler,
} from '@/utils/fa-to-en-numbers';
import { wordifyfa } from '@appointment/utils/wordifyfa';
import { useSendBonusSMSForRepair } from '@appointment/services/Report';
import { SendIcon } from 'lucide-react';
import takhfifkadeVector from '@appointment/assets/images/takhfifkade.svg';
import { Alert } from '@/components/ui/alert-dialog';
import { useGetUserInfo } from '@appointment/services/User';
import { Select, SelectItem } from '@/components/ui/select';
import { useGetSMSPatterns } from '@/apps/appointment/services/SMSPatterns';
import toast from 'react-hot-toast';
import { SMSPatternGroupKeyEnum } from '@/apps/appointment/utils/enums';
import { replaceDataInSMSPattern } from '@/apps/appointment/components/SMSPatternSelector';

const initialRepairSMS = {
  amount: '',
  days: '',
  pattern: 'amount',
};
type Props = { selectedItem?: IRepair; onClose: () => void };
const RepairDiscountModal = ({ selectedItem, onClose }: Props) => {
  const { data: userInfo } = useGetUserInfo();
  const {
    data: SMSPatterns,
    // isLoading: SMSPatternsLoading
  } = useGetSMSPatterns();
  const {
    control,
    register,
    setValue,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<{
    amount: number | string;
    days: number | string;
    pattern: string | null;
  }>({ defaultValues: initialRepairSMS });
  const {
    mutate: sendBonusSMSForRepair,
    isPending: sendBonusSMSForRepairPending,
  } = useSendBonusSMSForRepair();
  const sendRepairSMSHandler = handleSubmit((data) => {
    if (selectedItem) {
      const firstRepairDiscountAmountItem =
        SMSPatterns?.[SMSPatternGroupKeyEnum.RepairDiscountAmount]?.[0];
      const firstRepairDiscountPercentItem =
        SMSPatterns?.[SMSPatternGroupKeyEnum.RepairDiscountPercent]?.[0];
      if (!firstRepairDiscountAmountItem || !firstRepairDiscountPercentItem) {
        return toast.error('خطا در دریافت محتوای پیام');
      }
      const SMSPattern =
        data.pattern === 'amount'
          ? firstRepairDiscountAmountItem
          : firstRepairDiscountPercentItem;
      Alert.fire({
        imageUrl: takhfifkadeVector,
        imageHeight: 110,
        html: `<div class="text-base">
        <p class='mb-5 font-bold text-lg'>آیا اطلاعات زیر را جهت ارسال پیام تخفیف تایید میکنید؟</p>
        <p class="font-bold text-start mb-2">متن پیام:</p>
        <div class="text-start">
          <p>${replaceDataInSMSPattern(SMSPattern.text, {
            amount: data.amount,
            days: data.days,
            service: selectedItem.service,
            artistName: userInfo?.current_user.name,
            phoneNumber: userInfo?.current_user.phone_number,
          })}</p>
        </div>
        <p class="text-start my-2">
          <b>تعداد کسر پیامک‌ها:</b> ${SMSPattern.smsCount}
        </p>
      </div>`,
        showCancelButton: true,
        confirmButtonText: 'بله',
        cancelButtonText: 'خیر',
      }).then((result) => {
        if (result.isConfirmed) {
          sendBonusSMSForRepair(
            {
              ...data,
              pattern: SMSPattern.id,
              appointment_id: selectedItem.appointment_id,
              amount: +data.amount.toString().replace(/,/g, ''),
            },
            {
              onSuccess: (response) => {
                if (response.status >= 200 && response.status < 300) onClose();
              },
            },
          );
        }
      });
    }
  });
  // ============================================
  return (
    <Modal
      isOpen={!!selectedItem}
      onClose={onClose}
      size="sm"
      title={`ارسال SMS تخفیف برای ترمیم ${selectedItem?.service}`}
      description={`مشترک: ${selectedItem?.name}`}
      position="top"
    >
      <form
        className="max-h-[60vh] py-3 px-5 grid grid-cols-1 gap-5"
        onSubmit={sendRepairSMSHandler}
      >
        <div className="relative min-w-60">
          {watch('pattern') === 'amount' ? (
            <>
              <Input
                label="مبلغ"
                required
                // type="number"
                inputMode="numeric"
                {...register('amount', {
                  required: true,
                  maxLength: {
                    value: 9, // 9 because of , seprator
                    message: 'حداکثر تعداد ارقام مجاز 7 رقم میباشد',
                  },
                  validate: (value) => {
                    const isNumeric = /^[0-9,]+$/.test(value.toString());
                    if (!isNumeric) return 'مبلغ وارد شده صحیح نیست.';
                  },
                })}
                error={errors.amount}
                onInput={(e) => {
                  const target = e.target as HTMLInputElement;
                  if (!target.value) {
                    target.value = '';
                    return;
                  }
                  const enDigitsValue = farsiDigitsConverter(target.value);
                  const digits = enDigitsValue.replace(/\D/g, '');
                  const formattedValue = Number(digits).toLocaleString('en-US');
                  target.value = formattedValue;
                }}
              />
              {watch('amount') ? (
                <p className="text-sm mt-2">
                  معادل: {wordifyfa(watch('amount'))} تومان
                </p>
              ) : (
                <></>
              )}
            </>
          ) : (
            <Input
              label="میزان تخفیف"
              required
              // type="number"
              inputMode="numeric"
              {...register('amount', {
                required: true,
                validate: (v) => {
                  const isNumeric = /^[0-9,]+$/.test(v.toString());
                  if (!isNumeric) return 'درصد وارد شده صحیح نیست.';
                  const value = +v.toString().replace(/,/g, '');
                  if (value > 100) return 'حداکثر میزان تخفیف درصدی 100 میباشد';
                  if (value <= 0) return 'حداقل میزان تخفیف درصدی 1 میباشد';
                  return true;
                },
              })}
              onInput={numberOnInputHandler}
              error={errors.amount}
            />
          )}
          <Select
            label="نوع تخفیف"
            required
            control={control}
            name="pattern"
            wrapperClassName="absolute top-0 left-[3px]"
            triggerClassName="min-w-[unset] w-28 bg-primary text-white min-h-[unset] mt-[3px]"
            contentClassName="z-[210]"
            afterOnchange={() => setValue('amount', '')}
          >
            <SelectItem value="amount">تومان</SelectItem>
            <SelectItem value="percent">درصد</SelectItem>
          </Select>
        </div>
        <Input
          label="تعداد روزهای اعتبار تخفیف"
          required
          // type="number"
          inputMode="numeric"
          {...register('days', {
            required: true,
            maxLength: {
              value: 3,
              message: 'حداکثر تعداد ارقام مجاز 3 رقم میباشد',
            },
            validate: (value) => {
              const isNumeric = /^[0-9]+$/.test(value.toString());
              if (!isNumeric) return 'مقدار وارد شده صحیح نیست.';
            },
          })}
          error={errors.days}
          onInput={numberOnInputHandler}
        />
        <Button
          type="submit"
          className="rounded-full mt-5"
          isLoading={sendBonusSMSForRepairPending}
        >
          ارسال SMS <SendIcon />
        </Button>
      </form>
    </Modal>
  );
};

export default RepairDiscountModal;
