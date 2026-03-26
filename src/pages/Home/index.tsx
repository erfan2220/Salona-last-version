import { useState } from 'react'
import TodayAppointmentCard from './+components/TodayAppointmentCard.tsx'
import TommorrowAppointmentCard from './+components/TommorrowAppointmentCard.tsx'
import SectionName from './+components/SectionName.tsx'
import twoUsers from '../../assets/images/users.png'
import Button from './+components/Button.tsx'
import settings from '../../assets/images/setting.png'
import trigger from '../../assets/images/trigger.png'
import HorizontalScrollGallery from './+components/HorizontalScrollGallery.tsx'
import quickAppoint from '../../assets/images/quickAppointment.png'
import appointTable from '../../assets/images/appointmentTable.png'
import ad from '../../assets/images/ad.png'
import HorizontalScrollAdGallery from './+components/HorizontalScrollAdGallery.tsx'
import hand from '../../assets/images/practical.png'
import ServicesGrid from './+components/Grid.tsx'
import OverlayImageWithIcons from './+components/OverlayImageWithIcons.tsx'
import mainBg from '../../assets/images/support.png';
import icon1 from '../../assets/images/search.png';
import icon2 from '../../assets/images/menu.png';
import icon3 from '../../assets/images/gift.png';
import icon4 from '../../assets/images/bell.png';
import rose  from '../../assets/images/rose.png'
import textureBg from '../../assets/images/roseWall.png';
import LayeredImages from './+components/LayeredImages.tsx'
import roydadha from '../../assets/images/roydadha.png'
import shop from '../../assets/images/shop.png'
import giftcard from '../../assets/images/giftcard.png'
import advancedAppoint from '../../assets/images/advancedApponitment.png'
import requests from '../../assets/images/requests.png'
import smileFace from '../../assets/images/smile.png'
import EmojiSelector from './+components/EmojiSelector.tsx'
import giftCard1 from '../../assets/images/gCard1.png'
import giftCard2 from '../../assets/images/gCard2.png'
import grayWall from '../../assets/images/grayWall.png'
const Home = () => {
  const [onToday, setOnToday] = useState(true);

  const appointments = [
    {
      name: "پریسا آذری",
      number: "09121234567",
      service: "ترمیم ناخن",
      time: "14:30",
      isCanceled: false
    },
    {
      name: "پریسا آذری",
      number: "09121234567",
      service: "ترمیم ناخن",
      time: "14:30",
      isCanceled: true
    },
    {
      name: "سارا کیای",
      number: "09121234567",
      service: "ترمیم ناخن",
      time: "14:30",
      isCanceled: false
    },
    {
      name: "پریسا آذری",
      number: "09121234567",
      service: "ترمیم ناخن",
      time: "14:30",
      isCanceled: false
    },
  ]

  const ads = [
    {
      description: "تبلیغات کسب و کارهای دیگر",
      background: ad
    },
    {
      description: "تبلیغات کسب و کارهای دیگر",
      background: ad
    },
    {
      description: "تبلیغات کسب و کارهای دیگر",
      background: ad
    },
    {
      description: "تبلیغات کسب و کارهای دیگر",
      background: ad
    }
  ]

  const icons = [
    { icon: icon1, alt: "Icon 1", onClick: () => console.log('Icon 1 clicked') },
    { icon: icon2, alt: "Icon 2", onClick: () => console.log('Icon 2 clicked') },
    { icon: icon3, alt: "Icon 3" },
    { icon: icon4, alt: "Icon 4" },
  ];

  const happenings = [
    {
      description: "آموزش ها",
      background: grayWall,
      width: 243,
      height: 161,
    },
    {
      description: "تخفیف ها",
      background: grayWall,
      width: 243,
      height: 161,
    }
  ]

  const shopping = [
    {
      description: "خرید",
      background: grayWall,
      width: 243,
      height: 161,
    },
    {
      description: "خرید",
      background: grayWall,
      width: 243,
      height: 161,
    }
  ]

  const appointmentScrollPageItems = [{background: appointTable}, {background:quickAppoint}, {background:advancedAppoint}, {background:requests}]

  const giftCardScrollPageItems = [{ background: giftCard1 }, { background: giftCard2 }]

  return (
    <>
      <div className="w-full">
        <OverlayImageWithIcons 
          mainImage={mainBg} 
          icons={icons} 
        />
      </div>
      <div className="w-[370px] h-[140px]">
        <LayeredImages 
          mainImage={textureBg}
          overlayImage={rose}
        />
      </div>
      {onToday ? 
        <div className="w-[358px] h-[164px] text-sm mx-3 mb-10" dir="rtl">
          <div className="flex bg-white justify-between items-center">
            <SectionName name={"نوبت‌ها"} icon={twoUsers}/>
            <div className='flex w-1/2 justify-center items-center'>
              <div className="w-1/2 py-2 text-center font-bold text-[#6b4e9e]" onClick={() => setOnToday(false)}>فردا</div>
              <div className="w-1/2 py-2 rounded-[18px] rounded-bl-[0px] text-center font-bold text-black bg-[#f7eeff]">امروز</div>
            </div>
          </div>

          <div className="w-[358px] h-[147px] flex flex-col gap-3 px-3 py-4 bg-[#f7eeff] rounded-[16px] rounded-tl-[0px] overflow-scroll">
            {appointments.map((appointment, index) => (
              <TodayAppointmentCard key={index} name={appointment.name} time={appointment.time} service={appointment.service} number={appointment.number} isCanceled={appointment.isCanceled}/>
            ))}
          </div>
        </div>
        : 
        <div className="w-[358px] h-[164px] text-sm font-vazirmatn mx-3 mb-10" dir="rtl">
        <div className="flex bg-white justify-between items-center">
            <SectionName name={"نوبت‌ها"} icon={twoUsers}/>
            <div className='flex w-1/2 justify-center items-center'>
              <div className="w-1/2 py-2 rounded-[18px] rounded-b-[0px] text-center font-bold text-black bg-[#eef9ff]">فردا</div>
              <div className="w-1/2 py-2 text-center font-bold text-[#6b4e9e]" onClick={() => setOnToday(true)}>امروز</div>
            </div>
          </div>

          <div className="w-[358px] h-[147px] flex flex-col gap-3 px-3 py-4 bg-[#eef9ff] rounded-[16px]">
            {appointments.map((appointment, index) => (
              <TommorrowAppointmentCard key={index} name={appointment.name} time={appointment.time} service={appointment.service} number={appointment.number} isCanceled={appointment.isCanceled}/>
            ))}
          </div>
        </div>
      }
      <div className='flex justify-center gap-3 mt-4'>
        <Button name={"نوبت سریع"} icon={trigger}/>
        <Button name={"نوبت پیشرفته"} icon={settings}/>
        <Button name={"درخواست‌ها"} icon={undefined}/>     
      </div>
      <HorizontalScrollGallery items={appointmentScrollPageItems}/>
      <HorizontalScrollAdGallery items={ads}/>
      <SectionName name={"کابردی ها"} icon={hand}/>
      <ServicesGrid />
      <SectionName name={"کارت هدیه"} icon={giftcard}/>
      <HorizontalScrollGallery items={giftCardScrollPageItems}/>
      <SectionName name={"رویداد ها"} icon={roydadha}/>
      <HorizontalScrollAdGallery items={happenings}/>
      <SectionName name={"فروشگاه"} icon={shop}/>
      <HorizontalScrollAdGallery items={shopping}/>
      <SectionName name={"حالت چطوره ؟"} icon={smileFace}/>
      <EmojiSelector />
    </>
  )
}

export default Home