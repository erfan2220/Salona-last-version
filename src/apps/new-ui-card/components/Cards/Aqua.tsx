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
import ShareCardLinkButton from '@card/components/ShareCardLinkButton';
import FullScreenDialog from '@card/components/FullScreenDialog';
import { BankCard } from '@card/components/BankCard';
import StaticMap from '@card/components/Map/StaticMap';
import SocialMediaLink from '@/components/SocialMediaLink';
import ReserveAppointmentButton from '../ReserveAppointmentButton';

const Aqua = ({
  name,
  name_work,
  phone,
  mobile,
  introduction,
  // profile_banner,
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
    <div className="relative bg-gradient-to-br from-[#85b6bf] to-white text-white rounded-xl overflow-hidden border shadow-lg w-full sm:w-[450px] min-h-[50vh]">
      <div className="absolute flex items-center justify-center gap-3 top-3 start-3">
        <ShareCardLinkButton
          className="size-14 p-2 bg-[#08c6e9] flex items-center justify-center rounded-full text-white border-4 border-white"
          link={link_shorten}
        />
        <SaveContactButton
          className="size-14 p-2 bg-[#08c6e9] flex items-center justify-center rounded-full text-white border-4 border-white"
          contactName={name}
          phoneNumber={mobile}
        />
      </div>
      <div className="bg-gradient-to-br from-[#08c6e9] to-[#057dab] w-full flex flex-col pt-20 sm:pt-10">
        <Avatar src={profile_photo} className="size-32 mx-auto" />
        <p className="text-2xl text-center leading-[50px] break-word">{name}</p>
        <p className="text-lg text-center break-word">{name_work}</p>
        <br />
        <div className="flex items-center justify-center">
          {mobile && (
            <a
              className="flex flex-1 items-center justify-center p-2 flex-col gap-2 border border-white text-xl hover:bg-white/50 cursor-pointer"
              href={`tel:${mobile}`}
            >
              <SmartphoneIcon />
              <span>همراه</span>
            </a>
          )}
          {phone && (
            <a
              className="flex flex-1 items-center justify-center p-2 flex-col gap-2 border border-white text-xl hover:bg-white/50 cursor-pointer"
              href={`tel:${phone}`}
            >
              <PhoneIcon />
              <span>تلفن</span>
            </a>
          )}
          <FullScreenDialog
            trigger={
              <div className="flex items-center justify-center p-2 flex-col gap-2 border border-white text-xl hover:bg-white/50 cursor-pointer">
                <MapPinIcon />
                <span>آدرس</span>
              </div>
            }
            triggerClassName="flex-1"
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
                <div className="flex items-center justify-center p-2 flex-col gap-2 border border-white text-xl hover:bg-white/50 cursor-pointer">
                  <CreditCardIcon />
                  <span>کارت</span>
                </div>
              }
              triggerClassName="flex-1"
            >
              <BankCard cardOwnerName={name} cardNumber={bank_card_number} />
            </FullScreenDialog>
          )}
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 w-full mx-auto p-5 min-h-[300px]">
        {introduction && (
          <p className="text-justify text-lg text-[#555555] pt-5 break-word">
            {introduction}
          </p>
        )}
        <br />
        <ReserveAppointmentButton
          mobile={mobile}
          className="relative text-base font-bold w-full sm:w-3/4 h-14 bg-gradient-to-br from-[#08c6e9] to-[#057dab] py-1 px-2 text-white border-2 border-white rounded-full"
        />
        <br />
        <div className="flex items-center justify-center gap-8 mt-auto">
          {instagram && (
            <SocialMediaLink
              platform="instagram"
              username={instagram}
              className="bg-white text-[#e4405f] size-12 rounded-full p-2 active:scale-95"
            >
              <InstagramIcon />
            </SocialMediaLink>
          )}
          {whatsapp && (
            <SocialMediaLink
              platform="whatsapp"
              username={whatsapp}
              className="bg-white text-[#25d366] size-12 rounded-full p-2 active:scale-95"
            >
              <WhatsappIcon />
            </SocialMediaLink>
          )}
          {telegram && (
            <SocialMediaLink
              platform="telegram"
              username={telegram}
              className="bg-white text-[#0088cc] size-12 rounded-full p-2 active:scale-95"
            >
              <TelegramIcon />
            </SocialMediaLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Aqua;
