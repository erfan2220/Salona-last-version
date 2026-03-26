import { Avatar } from '@/components/ui/avatar';
import {
  CreditCardIcon,
  MapPinIcon,
  PhoneIcon,
  SmartphoneIcon,
} from 'lucide-react';
import {
  InstagramIcon,
  WhatsappIcon,
  TelegramIcon,
} from '@card/assets/images/icons';
import kittyIcon from '@card/assets/images/kitty.svg';
import lipsIcon from '@card/assets/images/lips-icon.png';
import nailBrushIcon from '@card/assets/images/nail-brush-icon.png';
import SaveContactButton from '@card/components/SaveContactButton';
import type { ICard } from '@card/utils/types';
import ShareCardLinkButton from '@card/components/ShareCardLinkButton';
import FullScreenDialog from '@card/components/FullScreenDialog';
import { BankCard } from '@card/components/BankCard';
import StaticMap from '@card/components/Map/StaticMap';
import SocialMediaLink from '@/components/SocialMediaLink';
import ReserveAppointmentButton from '../ReserveAppointmentButton';

const Lite = ({
  name,
  name_work,
  phone,
  mobile,
  introduction,
  profile_banner,
  profile_photo,
  address,
  latitude,
  longitude,
  link_shorten,
  instagram,
  telegram,
  whatsapp,
  bank_card_number,
  city,
  province,
}: ICard) => {
  return (
    <div className="relative text-[#222e7c] rounded-xl overflow-hidden border shadow-lg w-full sm:w-[450px] min-h-[50vh]">
      <div className="absolute flex items-center justify-center gap-3 top-3 start-3">
        <ShareCardLinkButton
          className="size-14 p-2 bg-[#c61567] flex items-center justify-center rounded-full text-white border-4 border-white"
          link={link_shorten}
        />
        <SaveContactButton
          className="size-14 p-2 bg-[#c61567] flex items-center justify-center rounded-full text-white border-4 border-white"
          contactName={name}
          phoneNumber={mobile}
        />
      </div>
      <div
        className="bg-cover bg-center w-full h-[350px]"
        style={{
          backgroundImage: `url(${profile_banner})`,
        }}
      ></div>
      <div className="bg-[#f2e2f0] relative flex flex-col items-center justify-center gap-2 w-full mx-auto p-5 border-t-[10px] border-[#c61567] rounded-t-[10rem] -mt-44">
        <img src={kittyIcon} className="absolute top-20 end-5 size-24 z-0" />
        <img src={lipsIcon} className="absolute top-1/2 end-2 size-24 z-0" />
        <img
          src={nailBrushIcon}
          className="absolute top-[80%] end-2 size-24 z-0"
        />
        <img
          src={nailBrushIcon}
          className="absolute top-32 start-5 size-24 z-0"
        />
        <img
          src={kittyIcon}
          className="absolute top-[70%] start-2 size-24 z-0"
        />
        <Avatar
          src={profile_photo}
          className="size-48 border-[6px] border-[#c61567] relative mx-auto -mt-20 mb-3 z-[1]"
        />
        <p className="break-word font-nastaliq text-4xl border-b border-[#51164f] py-2 px-10 text-center leading-[50px] z-[1]">
          {name}
        </p>
        <p className="text-2xl z-[1] break-word">{name_work}</p>
        <br />
        <ul className="flex flex-col items-center justify-center list-none space-y-5 w-full z-[1]">
          {mobile && (
            <li className="w-full sm:w-3/4">
              <a
                href={`tel:${mobile}`}
                className="relative w-full h-14 text-white py-1 px-2 bg-[#c61567] rounded-full flex items-center justify-between cursor-pointer"
              >
                <button className="absolute start-0 size-14 flex items-center justify-center rounded-full">
                  <SmartphoneIcon />
                </button>
                <p className="text-center w-full text-2xl sm:hidden">موبایل</p>
                <p className="text-center w-full text-2xl hidden sm:block">
                  {mobile}
                </p>
              </a>
            </li>
          )}
          {phone && (
            <li className="w-full sm:w-3/4">
              <a
                href={`tel:${phone}`}
                className="relative w-full h-14 text-white py-1 px-2 bg-[#c61567] rounded-full flex items-center justify-between cursor-pointer"
              >
                <button className="absolute start-0 size-14 flex items-center justify-center rounded-full">
                  <PhoneIcon />
                </button>
                <p className="text-center w-full text-2xl sm:hidden">تلفن</p>
                <p className="text-center w-full text-2xl hidden sm:block">
                  {phone}
                </p>
              </a>
            </li>
          )}
          <FullScreenDialog
            trigger={
              <li className="relative w-full sm:w-3/4 mx-auto h-14 text-white py-1 px-2 bg-[#c61567] rounded-full flex items-center justify-between cursor-pointer">
                <button className="absolute start-0 size-14 flex items-center justify-center rounded-full">
                  <MapPinIcon />
                </button>
                <p className="text-center w-full text-2xl">آدرس</p>
              </li>
            }
            triggerClassName="w-full"
          >
            <div className="flex flex-col items-center justify-center w-full mx-auto md:w-[500px] h-[500px]">
              <p className="text-xl font-bold mb-5">موقعیت مکانی روی نقشه</p>
              <StaticMap selectedPosition={[latitude, longitude]} />
              <p className="text-xl font-bold self-start mt-5">آدرس</p>
              <div className="w-full flex items-center gap-5 self-start text-start my-5">
                <div className="flex items-center justify-start gap-2">
                  <p>استان:</p>
                  <p className="py-1 px-3 bg-primary/50 rounded-lg">
                    {province}
                  </p>
                </div>
                <div className="flex items-center justify-start gap-2">
                  <p>شهر:</p>
                  <p className="py-1 px-3 bg-primary/50 rounded-lg">{city}</p>
                </div>
              </div>
              {address && (
                <div className="w-full text-start break-word">{address}</div>
              )}
            </div>
          </FullScreenDialog>
          {bank_card_number && (
            <FullScreenDialog
              trigger={
                <li className="relative w-full sm:w-3/4 mx-auto h-14 text-white py-1 px-2 bg-[#c61567] rounded-full flex items-center justify-between cursor-pointer">
                  <button className="absolute start-0 size-14 flex items-center justify-center rounded-full">
                    <CreditCardIcon />
                  </button>
                  <p className="text-center w-full text-2xl">کارت</p>
                </li>
              }
              triggerClassName="w-full"
            >
              <BankCard cardOwnerName={name} cardNumber={bank_card_number} />
            </FullScreenDialog>
          )}
          <li className="relative w-full sm:w-3/4 h-14 text-white py-1 px-2 bg-[#c61567] rounded-full flex items-center justify-between cursor-pointer">
            <div className="flex items-center justify-center gap-2">
              {instagram && (
                <SocialMediaLink
                  platform="instagram"
                  username={instagram}
                  className="size-8 active:scale-95"
                >
                  <InstagramIcon />
                </SocialMediaLink>
              )}
              {whatsapp && (
                <SocialMediaLink
                  platform="whatsapp"
                  username={whatsapp}
                  className="size-8 active:scale-95"
                >
                  <WhatsappIcon />
                </SocialMediaLink>
              )}
              {telegram && (
                <SocialMediaLink
                  platform="telegram"
                  username={telegram}
                  className="size-8 active:scale-95"
                >
                  <TelegramIcon />
                </SocialMediaLink>
              )}
            </div>
            <p className="text-center w-full text-2xl">فضای مجازی</p>
          </li>
          <ReserveAppointmentButton
            mobile={mobile}
            className="relative text-base font-bold w-full sm:w-3/4 h-14 bg-white py-1 px-2 text-[#c61567] border-2 border-[#c61567] rounded-full"
          />
        </ul>
        <br />
        {introduction && (
          <>
            <div className="w-full sm:w-3/4 p-3 bg-[#c61567] rounded-xl z-[1]">
              <p className="text-justify text-white text-lg break-word">
                {introduction}
              </p>
            </div>
            <br />
          </>
        )}
      </div>
    </div>
  );
};

export default Lite;
