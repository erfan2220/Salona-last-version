import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { appointmentRoutes } from '@appointment/routes';
import { useForm } from 'react-hook-form';
import { toPng } from 'html-to-image';
import toast from 'react-hot-toast';
import { Alert } from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import {
  farsiDigitsConverter,
  numberOnInputHandler,
} from '@/utils/fa-to-en-numbers';
import ServiceSelector from '@appointment/components/ServiceSelector';
import { wordifyfa } from '@appointment/utils/wordifyfa';
import GiftCardTextSelector from './+components/GiftCardTextSelector';
import { IShareGiftCardForm } from '@appointment/utils/types';
import GiftCardsSlider from './+components/GiftCardTemplate';
import { isIOS } from 'react-device-detect';

const ShareGiftCards = () => {
  const {
    control,
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<IShareGiftCardForm>({
    defaultValues: {
      amount: '',
      days: '',
      service: '',
      text: '',
    },
  });
  const [shareGiftCardLoading, setShareGiftCardLoading] = useState(false);
  const shareGiftCardFormHandler = handleSubmit(async () => {
    try {
      setShareGiftCardLoading(true);
      const cardWrapperDiv = document.querySelector(
        '.swiper-slide-active',
      ) as HTMLElement;
      if (!cardWrapperDiv) return;
      if (isIOS) {
        await toPng(cardWrapperDiv);
        await toPng(cardWrapperDiv);
      }
      const dataUrl = await toPng(cardWrapperDiv);
      if (navigator.share) {
        const response = await fetch(dataUrl);
        const blob = await response.blob();
        const file = new File([blob], 'gift-card.png', {
          type: 'image/png',
        });
        await navigator.share({
          title: 'کارت هدیه',
          // text: data.text, // it's different in android and ios
          text: '', // So I commented it till i find a solution for text
          files: [file],
        });
        toast.success('کارت هدیه با موفقیت ارسال شد.');
      } else {
        Alert.fire({
          icon: 'info',
          text: 'قابلیت اشتراک گذاری در مرورگر شما پشتیبانی نمیشود. آیا مایل به دانلود تصویر کارت هدیه هستید؟',
          showCancelButton: true,
        }).then((result) => {
          if (result.isConfirmed) {
            const link = document.createElement('a');
            link.download = 'gift-card.png';
            link.href = dataUrl;
            link.click();
            link.remove();
            toast.success('کارت هدیه با موفقیت دانلود شد.');
          }
        });
      }
      setShareGiftCardLoading(false);
    } catch (error) {
      console.error('Error sharing gift card:', error);
      toast.error('خطا در اشتراک گذاری کارت هدیه');
    }
  });

  return (
    <div className="min-h-screen flex flex-col pb-16">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]"></div>
      <div className="flex flex-col items-center justify-center w-full -translate-y-36 -mb-48 md:-mb-28 mx-auto overflow-x-hidden">
        <GiftCardsSlider
          amount={watch('amount')}
          days={watch('days')}
          service={watch('service')}
          text={watch('text')}
        />
      </div>
      <div className="w-full max-w-3xl mx-auto flex flex-col md:flex-row flex-wrap gap-6 my-3 p-5">
        <GiftCardTextSelector
          required
          control={control}
          rules={{ required: true }}
          error={errors.text}
          onSubmitText={(newServiceTitle) => setValue('text', newServiceTitle)}
        />
        <div className="relative min-w-60">
          <Input
            label={
              <>
                مبلغ
                <sup>(تومان)</sup>
              </>
            }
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
        </div>
        <Input
          label="تعداد روزهای اعتبار"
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
            onClick={shareGiftCardFormHandler}
            isLoading={shareGiftCardLoading}
          >
            اشتراک گذاری
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ShareGiftCards;
