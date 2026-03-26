import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import {
  DicesIcon,
  LetterTextIcon,
  SmartphoneIcon,
  User2Icon,
} from 'lucide-react';
import { numberOnInputHandler } from '@/utils/fa-to-en-numbers';
import { MOBILE_REGEX_PATTERN } from '@/utils/constants';
import { useLoginEndUserOverCard } from '@/services/Reserve';
import { Textarea } from '@/components/ui/textarea';
import { Link, useSearchParams } from 'react-router-dom';
import { IReserveAppointmentDTO } from '@/apps/appointment/utils/types';
import { validateCaptcha } from 'react-simple-captcha';
import Captcha from '@/components/Captcha';
import ROUTES_OBJECT from '@/routes/RoutesObject';

const FormComponent = ({
  onFormSubmit,
}: {
  onFormSubmit: (data: IReserveAppointmentDTO) => void;
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [captchaValue, setCaptchaValue] = useState('');
  const captchaInputRef = useRef<HTMLInputElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{
    name: string;
    mobile: string;
    service: string;
    description: string;
  }>({
    defaultValues: {
      name: '',
      mobile: '',
      service: '',
      description: '',
    },
  });
  const {
    mutate: loginEndUserOverCard,
    isPending: loginEndUserOverCardPending,
  } = useLoginEndUserOverCard();
  const onSubmitHandler = handleSubmit((data) => {
    if (!captchaValue) {
      if (captchaInputRef.current) captchaInputRef.current.focus();
      return toast.error(
        'تکمیل کپچا برای جلوگیری از ورود ربات ها ضروری میباشد.',
      );
    }
    const isValidCaptcha = validateCaptcha(captchaValue);
    if (!isValidCaptcha) {
      setCaptchaValue('');
      return toast.error(
        'مقادیر وارد شده برای کپچا اشتباه است. لطفا ورودی های خود را مجددا بررسی نمایید.',
      );
    }
    loginEndUserOverCard(
      {
        phone_number: data.mobile,
      },
      {
        onSuccess: (response) => {
          if (response.status >= 200 && response.status < 300) {
            const prevParams = Object.fromEntries(searchParams);
            setSearchParams({ ...prevParams, mobile: data.mobile });
            onFormSubmit({
              ...data,
              artist_id: response.data.artist_id,
            });
          }
        },
      },
    );
  });

  return (
    <form className="grid gap-4 pb-24" onSubmit={onSubmitHandler}>
      <div className="relative text-start" data-aos="fade-down">
        <Input
          placeholder="نام"
          id="name"
          {...register('name', {
            required: true,
            maxLength: {
              value: 30,
              message: 'حداکثر تعداد کاراکتر مجاز 30 حرف میباشد',
            },
          })}
          error={errors.name}
          className="bg-primary/20 rounded-full py-5 ps-10"
        />
        <User2Icon className="text-primary absolute top-2 start-2" />
      </div>
      <div
        className="relative text-start"
        data-aos="fade-down"
        data-aos-delay="100"
        data-aos-offset="-500"
      >
        <Input
          placeholder="شماره موبایل"
          id="mobile"
          // type="number"
          inputMode="tel"
          {...register('mobile', {
            required: true,
            pattern: MOBILE_REGEX_PATTERN,
          })}
          error={errors.mobile}
          className="bg-primary/20 rounded-full py-5 pe-10"
          onInput={numberOnInputHandler}
        />
        <SmartphoneIcon className="text-primary absolute top-2 start-2" />
      </div>
      <div
        className="relative text-start"
        data-aos="fade-down"
        data-aos-delay="150"
        data-aos-offset="-500"
      >
        <Input
          placeholder="خدمات"
          id="service"
          {...register('service', {
            required: true,
            maxLength: {
              value: 30,
              message: 'حداکثر تعداد کاراکتر مجاز 30 حرف میباشد',
            },
          })}
          error={errors.service}
          className="bg-primary/20 rounded-full py-5 ps-10"
        />
        <DicesIcon className="text-primary absolute top-2 start-2" />
      </div>
      <div
        className="relative text-start"
        data-aos="fade-down"
        data-aos-delay="200"
        data-aos-offset="-500"
      >
        <Textarea
          placeholder="توضیحات (اختیاری)"
          className="[&>textarea]:ps-10 [&>textarea]:rounded-3xl"
          {...register('description', {
            maxLength: {
              value: 150,
              message: 'حداکثر تعداد کاراکتر مجاز 150 حرف میباشد',
            },
          })}
          rows={6}
          error={errors.description}
        />
        <LetterTextIcon className="text-primary absolute top-2 start-2" />
      </div>
      <div data-aos-delay="200" data-aos-offset="-700">
        <Captcha
          ref={captchaInputRef}
          inputClassName="bg-primary/20"
          value={captchaValue}
          onChange={setCaptchaValue}
        />
      </div>
      <div className="w-full fixed bottom-0 right-0 flex items-center justify-center p-3 z-10">
        <div className="max-w-3xl flex items-center justify-end gap-5 w-full bg-white p-3 rounded-md shadow-md border-t">
          <Link to={ROUTES_OBJECT.home}>
            <Button variant="outline" size="lg">
              بازگشت
            </Button>
          </Link>
          <Button
            type="submit"
            className="flex-1 max-w-40"
            size="lg"
            isLoading={loginEndUserOverCardPending}
          >
            رزرو نوبت
          </Button>
        </div>
      </div>
    </form>
  );
};

export default FormComponent;
