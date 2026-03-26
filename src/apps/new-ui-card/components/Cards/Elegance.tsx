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
import SaveContactButton from '@card/components/SaveContactButton';
import type { ICard } from '@card/utils/types';
import FullScreenDialog from '@card/components/FullScreenDialog';
import StaticMap from '@card/components/Map/StaticMap';
import { BankCard } from '@card/components/BankCard';
import ShareCardLinkButton from '@card/components/ShareCardLinkButton';
import SocialMediaLink from '@/components/SocialMediaLink';
import ReserveAppointmentButton from '../ReserveAppointmentButton';

const Elegance = ({
  // id,
  // created_at,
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
  // qrcode,
  // type,
  // user_id,
  // physycal_card_type,
  instagram,
  telegram,
  whatsapp,
  bank_card_number,
  city,
  province,
}: ICard) => {
  return (
    <div className="relative bg-[#f2f2f2] text-[#51164f] rounded-xl overflow-hidden border shadow-lg w-full sm:w-[450px] min-h-[50vh]">
      <div className="absolute flex items-center justify-center gap-3 top-3 start-3">
        <ShareCardLinkButton
          className="size-14 p-2 bg-[#51164f] flex items-center justify-center rounded-full text-white border-4 border-white"
          link={link_shorten}
        />
        <SaveContactButton
          className="size-14 p-2 bg-[#51164f] flex items-center justify-center rounded-full text-white border-4 border-white"
          contactName={name}
          phoneNumber={mobile}
        />
      </div>
      <div
        className="bg-cover bg-center w-full h-[230px]"
        style={{
          backgroundImage: `url(${profile_banner})`,
        }}
      ></div>
      <div className="flex flex-col items-center justify-center gap-2 w-full mx-auto p-5">
        <Avatar
          src={profile_photo}
          className="size-36 border-[6px] border-white relative mx-auto -mt-20 mb-3"
        />
        <p className="break-word font-nastaliq text-4xl border-b border-[#51164f] py-2 px-10 text-center leading-[50px]">
          {name}
        </p>
        <p className="text-2xl break-word">{name_work}</p>
        <br />
        <ul className="list-none space-y-5 w-full">
          {mobile && (
            <a
              href={`tel:${mobile}`}
              className="p-1 ps-5 border-4 border-[#51164f] rounded-full flex items-center justify-between cursor-pointer"
            >
              <span className="text-[#845d5d] text-lg sm:hidden">موبایل</span>
              <span className="text-[#845d5d] text-lg hidden sm:block">
                {mobile}
              </span>
              <button className="size-14 bg-[#51164f] flex items-center justify-center rounded-full text-white">
                <SmartphoneIcon />
              </button>
            </a>
          )}
          {phone && (
            <a
              href={`tel:${phone}`}
              className="p-1 ps-5 border-4 border-[#51164f] rounded-full flex items-center justify-between cursor-pointer"
            >
              <span className="text-[#845d5d] text-lg sm:hidden">تلفن</span>
              <span className="text-[#845d5d] text-lg hidden sm:block">
                {phone}
              </span>
              <button className="size-14 bg-[#51164f] flex items-center justify-center rounded-full text-white">
                <PhoneIcon />
              </button>
            </a>
          )}
          <FullScreenDialog
            trigger={
              <li className="p-1 ps-5 border-4 border-[#51164f] rounded-full flex items-center justify-between cursor-pointer">
                <span className="text-[#845d5d] text-lg">آدرس</span>
                <button className="size-14 bg-[#51164f] flex items-center justify-center rounded-full text-white">
                  <MapPinIcon />
                </button>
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
                <li className="p-1 ps-5 border-4 border-[#51164f] rounded-full flex items-center justify-between cursor-pointer">
                  <span className="text-[#845d5d] text-lg">کارت</span>
                  <button className="size-14 bg-[#51164f] flex items-center justify-center rounded-full text-white">
                    <CreditCardIcon />
                  </button>
                </li>
              }
              triggerClassName="w-full"
            >
              <BankCard cardOwnerName={name} cardNumber={bank_card_number} />
            </FullScreenDialog>
          )}
        </ul>
        <br />
        {introduction && (
          <>
            <p className="text-justify text-[#845d5d] break-word">
              {introduction}
            </p>
            <br />
          </>
        )}
        <ReserveAppointmentButton
          mobile={mobile}
          className="text-base w-full h-14 px-2 text-white bg-[#51164f] rounded-full"
        />
        <br />
        <div className="flex items-center justify-center gap-5 mt-auto">
          {instagram && (
            <SocialMediaLink
              platform="instagram"
              username={instagram}
              className="size-9 active:scale-95"
            >
              <InstagramIcon />
            </SocialMediaLink>
          )}
          {whatsapp && (
            <SocialMediaLink
              platform="whatsapp"
              username={whatsapp}
              className="size-9 active:scale-95"
            >
              <WhatsappIcon />
            </SocialMediaLink>
          )}
          {telegram && (
            <SocialMediaLink
              platform="telegram"
              username={telegram}
              className="size-9 active:scale-95"
            >
              <TelegramIcon />
            </SocialMediaLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Elegance;
