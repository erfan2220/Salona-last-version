import { useSendGroupDiscountToCustomers } from '@appointment/services/Customer';
import { IGroupDiscount } from '@appointment/utils/types';
import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { appointmentRoutes } from '@appointment/routes';
import smsSwalVector from '@appointment/assets/images/sms-swal-vector.png';
import { Alert } from '@/components/ui/alert-dialog';
import toast from 'react-hot-toast';
import takhfifkadeVector from '@appointment/assets/images/takhfifkade.svg';
import ServiceSelector from '@appointment/components/ServiceSelector';
import { useGetUserInfo } from '@appointment/services/User';
import SMSLinkSelector from '@appointment/components/SMSLinkSelector';
import CustomerSelectorList from '@appointment/components/CustomerSelectorList';
import {
  farsiDigitsConverter,
  numberOnInputHandler,
} from '@/utils/fa-to-en-numbers';
import { wordifyfa } from '@appointment/utils/wordifyfa';
import { Select, SelectItem } from '@/components/ui/select';
import { useGetSMSPatterns } from '../../services/SMSPatterns';
import { PageLoading } from '@/components/PageLoading';
import { SMSPatternGroupKeyEnum } from '../../utils/enums';
import { replaceDataInSMSPattern } from '../../components/SMSPatternSelector';

const initialGroupDiscount: IGroupDiscount = {
  customer_ids: [],
  amount: '',
  service: '',
  days: '',
  pattern: 'amount',
  sms_card_link: null,
};

const GroupDiscount = () => {
  const { data: userInfo } = useGetUserInfo();
  const { data: SMSPatterns, isLoading: SMSPatternsLoading } =
    useGetSMSPatterns();
  // ============================================
  // ================== ADD =====================
  // ============================================
  const useFormObject = useForm({ defaultValues: initialGroupDiscount });
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setValue,
    watch,
  } = useFormObject;
  const {
    mutate: sendGroupDiscountToCustomers,
    isPending: sendGroupDiscountToCustomersPending,
  } = useSendGroupDiscountToCustomers();
  const sendGroupDiscountHandler = handleSubmit((data) => {
    if (data.customer_ids.length === 0) {
      return toast.error('انتخاب حداقل یکی از مشتریان الزامی میباشد.');
    }
    const firstGroupDiscountAmountItem =
      SMSPatterns?.[SMSPatternGroupKeyEnum.GroupDiscountAmount]?.[0];
    const firstGroupDiscountPercentItem =
      SMSPatterns?.[SMSPatternGroupKeyEnum.GroupDiscountPercent]?.[0];
    if (!firstGroupDiscountAmountItem || !firstGroupDiscountPercentItem) {
      return toast.error('خطا در دریافت محتوای پیام');
    }
    const SMSPattern =
      data.pattern === 'amount'
        ? firstGroupDiscountAmountItem
        : firstGroupDiscountPercentItem;
    Alert.fire({
      imageUrl: smsSwalVector,
      imageHeight: 150,
      html: `<div class="text-base">
        <p class='mb-5 font-bold text-lg'>آیا اطلاعات زیر را تایید میکنید؟</p>
        <p class="font-bold text-start mb-2">متن پیام:</p>
        <div class="text-start">
          <p>${replaceDataInSMSPattern(SMSPattern.text, {
            amount: data.amount,
            days: data.days,
            smsCardLink: data.sms_card_link,
            service: data.service,
            artistName: userInfo?.current_user.name,
            phoneNumber: userInfo?.current_user.phone_number,
          })}</p>
        </div>
        <p class="text-start my-2"><b>تعداد مشتریان دریافت کننده پیامک:</b> ${
          data.customer_ids.length
        }</p>
        <p class="text-start my-2">
          <b>تعداد کسر پیامک‌ها:</b> ${
            data.customer_ids.length * SMSPattern.smsCount
          }
          <br/>
          <small>(${SMSPattern.smsCount} پیامک به ازای هر نفر)</small>
        </p>
      </div>`,
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed) {
        sendGroupDiscountToCustomers({
          ...data,
          pattern: SMSPattern.id,
          amount: +data.amount.toString().replace(/,/g, ''),
        });
      }
    });
  });
  // ============================================
  const selectedCustomerIds = watch('customer_ids');

  return (
    <div className="min-h-screen flex flex-col pb-16">
      <PageLoading show={SMSPatternsLoading} />
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          ارسال پیامک تخفیف گروهی
        </p>
      </div>
      <img
        src={takhfifkadeVector}
        className="w-52 lg:w-64 h-auto mx-auto -translate-y-16 -mb-16 min-h-28"
      />
      <div className="w-full max-w-3xl mx-auto flex flex-col md:flex-row flex-wrap gap-6 my-3 p-5">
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
        <ServiceSelector
          required
          control={control}
          rules={{ required: true }}
          error={errors.service}
          onAddNewService={(newServiceTitle) =>
            setValue('service', newServiceTitle)
          }
        />
        <SMSLinkSelector
          useFormObject={useFormObject}
          description="پیامک تخفیف گروهی به انتخاب شما میتواند حاوی لینک کارت ویزیت اختصاصی (که در سامانه کارت ویزیت ساخته‌اید) یا شماره موبایل شما باشد."
          otherOptionText="شماره موبایل"
        />
        <CustomerSelectorList
          selectedCustomerIds={selectedCustomerIds}
          onChangeIds={(newIds) => setValue('customer_ids', newIds)}
        />
      </div>
      <div className="w-full fixed bottom-0 right-0 flex items-center justify-center p-3 z-10">
        <div className="max-w-3xl flex items-center justify-end gap-5 w-full bg-white p-3 rounded-md shadow-md border-t">
          <Link to={appointmentRoutes.explore}>
            <Button variant="outline" size="lg">
              بازگشت
            </Button>
          </Link>
          <Button
            className="flex-1 max-w-40"
            size="lg"
            onClick={sendGroupDiscountHandler}
            isLoading={sendGroupDiscountToCustomersPending}
          >
            ارسال SMS
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GroupDiscount;
