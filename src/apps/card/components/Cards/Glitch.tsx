import { Avatar } from '@/components/ui/avatar';
import {
  CreditCardIcon,
  InfoIcon,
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
import hairCurler from '@card/assets/images/hair-curler.png';
import hairDresser from '@card/assets/images/hair-dresser.png';
import type { ICard } from '@card/utils/types';
import ShareCardLinkButton from '@card/components/ShareCardLinkButton';
import StaticMap from '@card/components/Map/StaticMap';
import FullScreenDialog from '@card/components/FullScreenDialog';
import { BankCard } from '@card/components/BankCard';
import { cn } from '@/utils/cn';
import SocialMediaLink from '@/components/SocialMediaLink';
import ReserveAppointmentButton from '../ReserveAppointmentButton';

const Glitch = ({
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
  const listNullableItemsLength = [
    mobile,
    phone,
    bank_card_number,
    latitude,
    introduction,
  ].filter(Boolean).length;
  return (
    <div className="relative bg-[#d7d2dd] text-white rounded-xl overflow-hidden border shadow-lg w-full sm:w-[450px] min-h-[50vh]">
      <div className="absolute flex items-center justify-center gap-3 top-3 start-3">
        <ShareCardLinkButton
          className="size-14 p-2 bg-white flex items-center justify-center rounded-full text-[#656bf8] border-4 border-[#656bf8] z-[1]"
          link={link_shorten}
        />
        <SaveContactButton
          className="size-14 p-2 bg-white flex items-center justify-center rounded-full text-[#656bf8] border-4 border-[#656bf8] z-[1]"
          contactName={name}
          phoneNumber={mobile}
        />
      </div>
      <div
        className="relative bg-cover bg-center bg-[#f4f4f4] w-full h-[210px]"
        style={{
          backgroundImage: `url(${profile_banner})`,
        }}
      >
        <img
          src={hairCurler}
          className="absolute top-3 end-3 size-20 sm:size-24"
        />
        <img
          src={hairDresser}
          className="absolute bottom-8 sm:bottom-1 start-0 size-20 sm:size-24"
        />
      </div>
      <div className="relative bg-[#656bf8] flex flex-col items-center justify-center gap-2 w-full mx-auto p-5">
        <div className="size-48 rounded-full border-4 border-[#353f4e] relative mx-auto -mt-20">
          <Avatar
            src={profile_photo}
            className="size-full  border-4 border-white"
          />
        </div>
        <p className="break-word text-4xl py-2 px-10 text-center leading-[50px]">
          {name}
        </p>
        <p className="text-2xl break-word">{name_work}</p>
        <br />
        <div
          className={cn(
            'list-none w-72 flex flex-wrap justify-center items-center gap-8',
            listNullableItemsLength >= 3 ? '[&>*:nth-child(2)]:scale-125' : '',
          )}
        >
          {mobile && (
            <div className="flex flex-col items-center justify-center gap-1">
              <a
                href={`tel:${mobile}`}
                className="size-16 p-3.5 flex items-center justify-center rounded-full bg-white text-[#353f4e] shadow-lg"
              >
                <SmartphoneIcon className="size-full" />
              </a>
              <span>همراه</span>
            </div>
          )}
          {bank_card_number && (
            <FullScreenDialog
              trigger={
                <div className="flex flex-col items-center justify-center gap-1">
                  <button className="size-16 p-3.5 flex items-center justify-center rounded-full bg-white text-[#353f4e] shadow-lg">
                    <CreditCardIcon className="size-full" />
                  </button>
                  <span>کارت</span>
                </div>
              }
            >
              <BankCard cardOwnerName={name} cardNumber={bank_card_number} />
            </FullScreenDialog>
          )}
          {phone && (
            <div className="flex flex-col items-center justify-center gap-1">
              <a
                href={`tel:${phone}`}
                className="size-16 p-3.5 flex items-center justify-center rounded-full bg-white text-[#353f4e] shadow-lg"
              >
                <PhoneIcon className="size-full" />
              </a>
              <span>تلفن</span>
            </div>
          )}
          <FullScreenDialog
            trigger={
              <div className="flex flex-col items-center justify-center gap-1">
                <button className="size-16 p-3.5 flex items-center justify-center rounded-full bg-white text-[#353f4e] shadow-lg">
                  <MapPinIcon className="size-full" />
                </button>
                <span>آدرس</span>
              </div>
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
          {introduction && (
            <FullScreenDialog
              trigger={
                <div className="col-span-3 flex flex-col items-center justify-center gap-1">
                  <button className="size-16 p-3.5 flex items-center justify-center rounded-full bg-white text-[#353f4e] shadow-lg">
                    <InfoIcon className="size-full" />
                  </button>
                  <span>اطلاعات</span>
                </div>
              }
            >
              <div className="flex flex-col items-center justify-center w-full mx-auto md:w-[500px] h-[500px]">
                <div className="w-full text-start break-word">
                  {introduction}
                </div>
              </div>
            </FullScreenDialog>
          )}
        </div>
        <br />
        <ReserveAppointmentButton
          mobile={mobile}
          className="relative text-base font-bold w-full sm:w-3/4 h-14 bg-white py-1 px-2 text-[#353f4e] border-2 border-[#353f4e] rounded-full"
        />
      </div>
      <div className="list-none w-full bg-[#db51eb] flex gap-3 items-center justify-center">
        {instagram && (
          <SocialMediaLink
            platform="instagram"
            username={instagram}
            className="text-white rounded-full size-14 p-2.5 active:scale-95"
          >
            <InstagramIcon />
          </SocialMediaLink>
        )}
        {whatsapp && (
          <SocialMediaLink
            platform="whatsapp"
            username={whatsapp}
            className="text-white rounded-full size-14 p-2.5 active:scale-95"
          >
            <WhatsappIcon />
          </SocialMediaLink>
        )}
        {telegram && (
          <SocialMediaLink
            platform="telegram"
            username={telegram}
            className="text-white rounded-full size-14 p-2.5 active:scale-95"
          >
            <TelegramIcon />
          </SocialMediaLink>
        )}
      </div>
    </div>
  );
};

export default Glitch;
