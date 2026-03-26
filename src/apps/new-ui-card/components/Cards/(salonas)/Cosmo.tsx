import {
  InstagramIcon,
  WhatsappIcon,
  TelegramIcon,
} from '@card/assets/images/icons';
import { BankCard } from '@card/components/BankCard';
import StaticMap from '@card/components/Map/StaticMap';
import SaveContactButton from '@card/components/SaveContactButton';
import ShareCardLinkButton from '@card/components/ShareCardLinkButton';
import SocialMediaLink from '@/components/SocialMediaLink';
import FullScreenDialog from '@card/components/FullScreenDialog';
import type { ICard } from '@card/utils/types';
import {
  CreditCardIcon,
  MapPinIcon,
  PhoneIcon,
  SmartphoneIcon,
} from 'lucide-react';
import ReserveAppointmentButton from '../../ReserveAppointmentButton';

const Cosmo = ({
  name,
  name_admin,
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
    <div className="relative bg-[#eefcff] text-[#3b3b3b] rounded-xl overflow-hidden border text-card-foreground shadow-lg w-full sm:w-[450px] min-h-[50vh]">
      <div className="absolute flex items-center justify-center gap-3 top-3 start-3">
        <ShareCardLinkButton
          className="size-14 p-2 bg-white flex items-center justify-center rounded-full text-black border-4 border-black"
          link={link_shorten}
        />
        <SaveContactButton
          className="size-14 p-2 bg-white flex items-center justify-center rounded-full text-black border-4 border-black"
          contactName={name}
          phoneNumber={mobile}
        />
      </div>
      <img
        src={profile_photo}
        className="w-full h-[400px] object-cover"
        alt={name}
      />
      <div className="bg-gradient-to-b from-transparent from-5% to-[#eefcff] w-full h-32 -mb-48 -translate-y-32"></div>
      <div className="relative flex flex-col items-center justify-center gap-2 w-full mx-auto p-5">
        <p className="break-word text-4xl border-b border-black text-black py-2 px-10 text-center leading-[50px]">
          {name}
        </p>
        <p className="text-2xl mb-2 break-word">مدیر: {name_admin}</p>
        <br />
        <div className="w-full flex items-center justify-center">
          {mobile && (
            <div className="p-3">
              <a
                href={`tel:${mobile}`}
                className="size-14 bg-[#05070c] flex items-center justify-center rounded-full text-white"
              >
                <SmartphoneIcon />
              </a>
            </div>
          )}
          {phone && (
            <div className="p-3 border-r-4 border-black">
              <a
                href={`tel:${phone}`}
                className="size-14 bg-[#05070c] flex items-center justify-center rounded-full text-white"
              >
                <PhoneIcon />
              </a>
            </div>
          )}
          {bank_card_number && (
            <FullScreenDialog
              trigger={
                <div className="size-14 bg-[#05070c] flex items-center justify-center rounded-full text-white">
                  <CreditCardIcon />
                </div>
              }
              triggerClassName="p-3 border-r-4 border-black"
            >
              <BankCard cardOwnerName={name} cardNumber={bank_card_number} />
            </FullScreenDialog>
          )}
          <FullScreenDialog
            trigger={
              <div className="size-14 bg-[#05070c] flex items-center justify-center rounded-full text-white">
                <MapPinIcon />
              </div>
            }
            triggerClassName="p-3 border-r-4 border-black"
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
        <br />
        {introduction && (
          <p className="text-justify break-word">{introduction}</p>
        )}
      </div>
      <ReserveAppointmentButton
        mobile={mobile}
        className="text-base w-full sm:w-3/4 max-w-[90%] mx-auto h-14 px-2 text-black border-2 font-bold border-black bg-white rounded-full"
      />
      <div className="relative w-full flex items-center justify-center gap-5 bg-white z-[1] py-3 border-t-4 border-black rounded-t-[3rem] mt-10">
        {instagram && (
          <SocialMediaLink
            platform="instagram"
            username={instagram}
            className="bg-black text-white rounded-full size-14 p-3.5 active:scale-95"
          >
            <InstagramIcon />
          </SocialMediaLink>
        )}
        {whatsapp && (
          <SocialMediaLink
            platform="whatsapp"
            username={whatsapp}
            className="bg-black text-white rounded-full size-14 p-3.5 active:scale-95"
          >
            <WhatsappIcon />
          </SocialMediaLink>
        )}
        {telegram && (
          <SocialMediaLink
            platform="telegram"
            username={telegram}
            className="bg-black text-white rounded-full size-14 p-3.5 active:scale-95"
          >
            <TelegramIcon />
          </SocialMediaLink>
        )}
      </div>
    </div>
  );
};

export default Cosmo;
