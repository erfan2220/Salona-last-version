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

const Noar = ({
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
    <div className="relative bg-[#b1afaf] text-[#353333] rounded-xl overflow-hidden border shadow-lg w-full sm:w-[450px] min-h-[50vh]">
      <div className="absolute flex items-center justify-center gap-3 top-3 start-3">
        <ShareCardLinkButton
          className="size-14 p-2 bg-[#353333] flex items-center justify-center rounded-full text-white border-4 border-white"
          link={link_shorten}
        />
        <SaveContactButton
          className="size-14 p-2 bg-[#353333] flex items-center justify-center rounded-full text-white border-4 border-white"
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
          className="size-52 border-[6px] border-white relative mx-auto -mt-36"
        />
        <div className="relative w-4/5 min-h-14 flex items-center justify-between">
          {mobile && (
            <a
              href={`tel:${mobile}`}
              className="relative size-14 bg-[#353333] flex items-center justify-center rounded-full text-white"
            >
              <SmartphoneIcon />
            </a>
          )}
          <div className="absolute w-fit whitespace-nowrap top-4 left-1/2 -translate-x-1/2 text-center">
            <p className="break-word font-nastaliq text-4xl py-2 px-10 leading-[50px]">
              {name}
            </p>
            <p className="text-lg break-word">{name_work}</p>
          </div>
          <FullScreenDialog
            trigger={
              <button className="relative size-14 bg-[#353333] flex items-center justify-center rounded-full text-white">
                <MapPinIcon />
              </button>
            }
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
        </div>
        <div className="w-4/5 min-h-14 flex items-center justify-between">
          {bank_card_number && (
            <FullScreenDialog
              trigger={
                <button className="relative size-14 bg-[#353333] flex items-center justify-center rounded-full text-white">
                  <CreditCardIcon />
                </button>
              }
            >
              <BankCard cardOwnerName={name} cardNumber={bank_card_number} />
            </FullScreenDialog>
          )}
          {phone && (
            <a
              href={`tel:${phone}`}
              className="relative size-14 bg-[#353333] flex items-center justify-center rounded-full text-white"
            >
              <PhoneIcon />
            </a>
          )}
        </div>
        <br />
        {introduction && (
          <>
            <p className="text-justify text-lg text-[#555555] border-t pt-5 break-word">
              {introduction}
            </p>
            <br />
          </>
        )}
        <ReserveAppointmentButton
          mobile={mobile}
          className="relative text-base font-bold w-full sm:w-3/4 h-14 bg-[#e5e7eb] py-1 px-2 text-[#353333] border-2 border-[#353333] rounded-full"
        />
        <br />
        <div className="flex items-center justify-center gap-5 mt-auto bg-[#353333] rounded-full py-2 px-5 shadow-2xl">
          {instagram && (
            <SocialMediaLink
              platform="instagram"
              username={instagram}
              className="bg-[#b1afaf] size-10 rounded-full p-1.5 active:scale-95"
            >
              <InstagramIcon />
            </SocialMediaLink>
          )}
          {whatsapp && (
            <SocialMediaLink
              platform="whatsapp"
              username={whatsapp}
              className="bg-[#b1afaf] size-10 rounded-full p-1.5 active:scale-95"
            >
              <WhatsappIcon />
            </SocialMediaLink>
          )}
          {telegram && (
            <SocialMediaLink
              platform="telegram"
              username={telegram}
              className="bg-[#b1afaf] size-10 rounded-full p-1.5 active:scale-95"
            >
              <TelegramIcon />
            </SocialMediaLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Noar;
