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
import ShareCardLinkButton from '@card/components/ShareCardLinkButton';
import type { ICard } from '@card/utils/types';
import FullScreenDialog from '@card/components/FullScreenDialog';
import { BankCard } from '@card/components/BankCard';
import StaticMap from '@card/components/Map/StaticMap';
import SocialMediaLink from '@/components/SocialMediaLink';
import ReserveAppointmentButton from '../ReserveAppointmentButton';

const Lucide = ({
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
    <div className="relative bg-[#d7d2dd] text-[#555] rounded-xl overflow-hidden border shadow-lg w-full sm:w-[450px] min-h-[50vh]">
      <div className="absolute flex items-center justify-center gap-3 top-3 start-3">
        <ShareCardLinkButton
          className="size-14 p-2 bg-[#513fcb] flex items-center justify-center rounded-full text-white border-4 border-white"
          link={link_shorten}
        />
        <SaveContactButton
          className="size-14 p-2 bg-[#513fcb] flex items-center justify-center rounded-full text-white border-4 border-white"
          contactName={name}
          phoneNumber={mobile}
        />
      </div>
      <div
        className="bg-gradient-to-l from-[#a170e1] from-30% to-[#513fcb] w-full h-[170px] bg-cover bg-center"
        style={{
          backgroundImage: `url(${profile_banner})`,
        }}
      ></div>
      <div className="relative flex flex-col items-center justify-center gap-2 w-full mx-auto p-5 -mt-10">
        <Avatar
          src={profile_photo}
          className="size-48 border-[6px] border-white relative mx-auto -mt-20"
        />
        <p className="break-word font-nastaliq text-4xl text-black border-b py-2 px-10 text-center leading-[50px] mt-3">
          {name}
        </p>
        <p className="text-2xl text-black mb-3 break-word">{name_work}</p>
        {introduction && (
          <div className="w-full sm:w-3/4 p-3">
            <p className="text-justify text-lg break-word">{introduction}</p>
          </div>
        )}
        <ul className="list-none w-3/4 flex gap-3 items-center justify-center">
          {bank_card_number && (
            <FullScreenDialog
              trigger={
                <li>
                  <button className="size-14 p-3.5 flex items-center justify-center rounded-full bg-gradient-to-l from-[#5d4eea] to-[#7f10ee] text-[#cac6c6]">
                    <CreditCardIcon className="size-full" />
                  </button>
                </li>
              }
            >
              <BankCard cardOwnerName={name} cardNumber={bank_card_number} />
            </FullScreenDialog>
          )}
          {mobile && (
            <li>
              <a
                href={`tel:${mobile}`}
                className="size-14 p-3.5 flex items-center justify-center rounded-full bg-gradient-to-l from-[#5d4eea] to-[#7f10ee] text-[#cac6c6]"
              >
                <SmartphoneIcon className="size-full" />
              </a>
            </li>
          )}
          {phone && (
            <li>
              <a
                href={`tel:${phone}`}
                className="size-14 p-3.5 flex items-center justify-center rounded-full bg-gradient-to-l from-[#5d4eea] to-[#7f10ee] text-[#cac6c6]"
              >
                <PhoneIcon className="size-full" />
              </a>
            </li>
          )}
          <FullScreenDialog
            trigger={
              <li>
                <button className="size-14 p-3.5 flex items-center justify-center rounded-full bg-gradient-to-l from-[#5d4eea] to-[#7f10ee] text-[#cac6c6]">
                  <MapPinIcon className="size-full" />
                </button>
              </li>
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
        </ul>
        <br />
        <ReserveAppointmentButton
          mobile={mobile}
          className="relative text-base font-bold w-full sm:w-3/4 h-14 bg-[#e5e7eb] py-1 px-2 text-[#5d4eea] border-2 border-[#5d4eea] rounded-full"
        />
        <br />
        <div className="list-none w-3/4 flex gap-3 items-center justify-center">
          {instagram && (
            <SocialMediaLink
              platform="instagram"
              username={instagram}
              className="bg-[#E1306C] text-white rounded-full size-12 p-2.5 active:scale-95"
            >
              <InstagramIcon />
            </SocialMediaLink>
          )}
          {whatsapp && (
            <SocialMediaLink
              platform="whatsapp"
              username={whatsapp}
              className="bg-[#25D366] text-white rounded-full size-12 p-2.5 active:scale-95"
            >
              <WhatsappIcon />
            </SocialMediaLink>
          )}
          {telegram && (
            <SocialMediaLink
              platform="telegram"
              username={telegram}
              className="bg-[#0088cc] text-white rounded-full size-12 p-2.5 active:scale-95"
            >
              <TelegramIcon />
            </SocialMediaLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Lucide;
