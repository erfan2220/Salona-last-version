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
import manicureIcon from '@card/assets/images/manicure.png';
import nailPolishIcon from '@card/assets/images/nail-polish.png';
import ShareCardLinkButton from '@card/components/ShareCardLinkButton';
import type { ICard } from '@card/utils/types';
import FullScreenDialog from '@card/components/FullScreenDialog';
import { BankCard } from '@card/components/BankCard';
import StaticMap from '@card/components/Map/StaticMap';
import { cn } from '@/utils/cn';
import SocialMediaLink from '@/components/SocialMediaLink';
import ReserveAppointmentButton from '../ReserveAppointmentButton';

const Taravat = ({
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
  const diagonalNullableItemsLength = [
    mobile,
    phone,
    bank_card_number,
    latitude,
  ].filter(Boolean).length;
  return (
    <div className="relative bg-[#f2f2f2] text-[#3b3b3b] rounded-xl overflow-hidden border shadow-lg w-full sm:w-[450px] min-h-[50vh]">
      <div className="absolute flex items-center justify-center gap-3 top-3 start-3">
        <ShareCardLinkButton
          className="size-14 p-2 bg-[#656bf8] flex items-center justify-center rounded-full text-white border-4 border-white"
          link={link_shorten}
        />
        <SaveContactButton
          className="size-14 p-2 bg-[#656bf8] flex items-center justify-center rounded-full text-white border-4 border-white"
          contactName={name}
          phoneNumber={mobile}
        />
      </div>
      <div
        className="bg-cover bg-left-top w-full h-[230px] rounded-b-full"
        style={{
          backgroundImage: `url(${profile_banner})`,
        }}
      ></div>
      <div className="relative flex flex-col items-center justify-center gap-2 w-full mx-auto p-5 -mt-16">
        <img
          src={manicureIcon}
          className="absolute top-32 start-5 size-24 z-0"
        />
        <img
          src={nailPolishIcon}
          className="absolute top-1/2 end-2 size-24 z-0"
        />
        <Avatar
          src={profile_photo}
          className="size-48 border-[6px] border-white relative mx-auto -mt-20"
        />
        <p className="break-word font-nastaliq text-4xl border-b border-[#51164f] py-2 px-10 text-center leading-[50px] z-[1]">
          {name}
        </p>
        <p className="text-2xl z-[1] break-word">{name_work}</p>
        <ul
          className="list-none w-3/4 grid place-items-center z-[1]"
          style={{
            gridTemplateRows: `repeat(${diagonalNullableItemsLength}, minmax(0, 1fr))`,
            gridTemplateColumns: `repeat(${diagonalNullableItemsLength}, minmax(0, 1fr))`,
          }}
        >
          {mobile && (
            <li className="col-start-1">
              <a
                href={`tel:${mobile}`}
                className="size-16 p-3 flex items-center justify-center rounded-full border-4 border-white bg-[#656bf8] text-white"
              >
                <SmartphoneIcon className="size-full" />
              </a>
            </li>
          )}
          {phone && (
            <li className="col-start-2 row-start-2">
              <a
                href={`tel:${phone}`}
                className="size-16 p-3 flex items-center justify-center rounded-full border-4 border-white bg-[#656bf8] text-white"
              >
                <PhoneIcon className="size-full" />
              </a>
            </li>
          )}
          {bank_card_number && (
            <FullScreenDialog
              trigger={
                <li>
                  <button className="size-16 p-3 flex items-center justify-center rounded-full border-4 border-white bg-[#656bf8] text-white">
                    <CreditCardIcon className="size-full" />
                  </button>
                </li>
              }
              triggerClassName={cn(
                'col-start-3 row-start-3',
                !phone && 'col-start-2 row-start-2',
              )}
            >
              <BankCard cardOwnerName={name} cardNumber={bank_card_number} />
            </FullScreenDialog>
          )}
          <FullScreenDialog
            trigger={
              <li>
                <button className="size-16 p-3 flex items-center justify-center rounded-full border-4 border-white bg-[#656bf8] text-white">
                  <MapPinIcon className="size-full" />
                </button>
              </li>
            }
            triggerClassName={cn(
              'col-start-4 row-start-4',
              !phone && !bank_card_number && 'col-start-2 row-start-2',
              !phone !== !bank_card_number && 'col-start-3 row-start-3', // XOR operator :D
            )}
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
        {introduction && (
          <div className="w-full sm:w-3/4 p-3 bg-[#656bf8] rounded-xl z-[1]">
            <p className="text-justify text-white text-lg break-word">
              {introduction}
            </p>
          </div>
        )}
        <br />
        <ReserveAppointmentButton
          mobile={mobile}
          className="relative text-base font-bold w-full sm:w-3/4 h-14 bg-white py-1 px-2 text-[#656bf8] border-2 border-[#656bf8] rounded-full"
        />
      </div>
      <div className="relative w-full flex items-center justify-center gap-5 bg-[#656bf8] z-[1] py-3 rounded-t-[3rem] mt-10">
        {instagram && (
          <SocialMediaLink
            platform="instagram"
            username={instagram}
            className="border-2 border-white text-white rounded-full size-14 p-3.5 active:scale-95"
          >
            <InstagramIcon />
          </SocialMediaLink>
        )}
        {whatsapp && (
          <SocialMediaLink
            platform="whatsapp"
            username={whatsapp}
            className="border-2 border-white text-white rounded-full size-14 p-3.5 active:scale-95"
          >
            <WhatsappIcon />
          </SocialMediaLink>
        )}
        {telegram && (
          <SocialMediaLink
            platform="telegram"
            username={telegram}
            className="border-2 border-white text-white rounded-full size-14 p-3.5 active:scale-95"
          >
            <TelegramIcon />
          </SocialMediaLink>
        )}
      </div>
    </div>
  );
};

export default Taravat;
