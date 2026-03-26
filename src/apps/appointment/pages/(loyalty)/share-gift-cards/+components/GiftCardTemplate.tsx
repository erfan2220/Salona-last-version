import { useMemo } from 'react';
import { cn } from '@/utils/cn';
import { IShareGiftCardForm } from '@appointment/utils/types';
import { EffectCoverflow } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import moment from 'jalali-moment';
import { formatPersianDate } from '@/utils/date-time';

interface CardProps extends IShareGiftCardForm {
  className: string;
}

const Card = ({ text, amount, days, service, className }: CardProps) => {
  const expireDate = useMemo(() => {
    if (!days) return '-- -- --';
    // if (+days === 0) return 'امروز';
    // if (+days === 1) return 'فردا';
    const today = moment().locale('fa');
    const futureDate = today.add(+days, 'days').format('YYYY-MM-DD');
    const result = formatPersianDate(futureDate);
    return result;
  }, [days]);
  return (
    <div
      className={cn(
        'relative size-full flex flex-col p-3 justify-start gap-2 rounded-xl bg-transparent shadow-lg bg-center bg-cover overflow-hidden',
        className,
      )}
      style={{
        colorAdjust: 'exact',
      }}
    >
      <p
        className="text-2xl text-center font-bold"
        style={{
          textShadow: 'black 1px 1px 1px',
        }}
      >
        کارت هدیه
      </p>
      <div className="flex flex-col gap-2 w-[65%] mr-auto mt-2 text-center">
        <p
          className="text-4xl font-nastaliq pb-1 pt-4"
          style={{
            textShadow: 'black 1px 1px 1px',
          }}
        >
          {text || 'متن روی کارت'}
        </p>
        <p className="font-bold">مبلغ هدیه {amount || '----'} تومان</p>
        <p>
          برای خدمات <b>{service || '--'}</b>
        </p>
        <p>
          معتبر تا <b>{expireDate}</b>
        </p>
      </div>
    </div>
  );
};
const GiftCardsSlider = (props: IShareGiftCardForm) => (
  <div>
    <Swiper
      effect="coverflow"
      grabCursor={true}
      centeredSlides={true}
      slidesPerView="auto"
      coverflowEffect={{
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
      }}
      pagination={true}
      modules={[EffectCoverflow]}
      className="scale-75 xs:scale-[0.8] sm:scale-100 py-5"
    >
      <SwiperSlide className="w-96 h-60 visible">
        <Card
          {...props}
          className="text-[#7c2e69] bg-[url('@appointment/assets/images/gift-cards/gc1.jpg')]"
        />
      </SwiperSlide>
      <SwiperSlide className="w-96 h-60 visible">
        <Card
          {...props}
          className="text-[#4E5337] bg-[url('@appointment/assets/images/gift-cards/gc2.jpg')]"
        />
      </SwiperSlide>
      <SwiperSlide className="w-96 h-60 visible">
        <Card
          {...props}
          className="text-[#3B2B4B] bg-[url('@appointment/assets/images/gift-cards/gc3.jpg')]"
        />
      </SwiperSlide>
      <SwiperSlide className="w-96 h-60 visible">
        <Card
          {...props}
          className="text-[#9C5F4A] bg-[url('@appointment/assets/images/gift-cards/gc4.jpg')]"
        />
      </SwiperSlide>
      <SwiperSlide className="w-96 h-60 visible">
        <Card
          {...props}
          className="text-[#2A432D] bg-[url('@appointment/assets/images/gift-cards/gc5.jpg')]"
        />
      </SwiperSlide>
      <SwiperSlide className="w-96 h-60 visible">
        <Card
          {...props}
          className="text-[#535481] bg-[url('@appointment/assets/images/gift-cards/gc6.jpg')]"
        />
      </SwiperSlide>
    </Swiper>
  </div>
);
export default GiftCardsSlider;
