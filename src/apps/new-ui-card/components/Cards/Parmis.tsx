import { Avatar } from '@/components/ui/avatar';
import {
  CreditCardIcon,
  MapPinIcon,
  PhoneIcon,
  Smartphone,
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
import { cn } from '@/utils/cn';
import SocialMediaLink from '@/components/SocialMediaLink';
import ReserveAppointmentButton from '../ReserveAppointmentButton';

const Parmis = ({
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
    <div className="relative bg-gradient-to-br from-white via-[#acb8b0] to-[#959090] text-black rounded-xl overflow-hidden border shadow-lg w-full sm:w-[450px] min-h-[50vh]">
      <div className="absolute flex items-center justify-center gap-3 top-3 start-3">
        <ShareCardLinkButton
          className="size-14 p-2 bg-gradient-to-br from-white via-[#acb8b0] to-[#f6f1f1] flex items-center justify-center rounded-full border-4 border-[#f6f1f1]"
          link={link_shorten}
        />
        <SaveContactButton
          className="size-14 p-2 bg-gradient-to-br from-white via-[#acb8b0] to-[#f6f1f1] flex items-center justify-center rounded-full border-4 border-[#f6f1f1]"
          contactName={name}
          phoneNumber={mobile}
        />
      </div>
      <div
        className="bg-cover bg-left-top w-full h-[230px]"
        style={{
          backgroundImage: `url(${profile_banner})`,
        }}
      ></div>
      <div className="relative flex flex-col items-center justify-center gap-2 w-full mx-auto p-5 -mt-10">
        <Avatar
          src={profile_photo}
          className="size-40 border-2 border-white relative mx-auto -mt-20"
        />
        <p className="break-word w-full text-4xl text-black border-b py-2 px-10 text-center leading-[50px]">
          {name}
        </p>
        <p className="text-2xl text-black break-word">{name_work}</p>
        <div className="w-full list-none grid grid-cols-2 gap-3">
          {mobile && (
            <div
              className={cn(
                'bg-gradient-to-br from-white via-[#acb8b0] to-[#f6f1f1] shadow-2xl p-1 ps-5 border border-black rounded-md cursor-pointer text-lg',
                !phone && bank_card_number && 'col-span-2',
              )}
            >
              <a
                href={`tel:${mobile}`}
                className="w-full  flex items-center justify-center gap-2"
              >
                همراه <Smartphone className="size-7" />
              </a>
            </div>
          )}
          {phone && (
            <div className=" bg-gradient-to-br from-white via-[#acb8b0] to-[#f6f1f1] shadow-2xl p-1 ps-5 border border-black rounded-md cursor-pointer text-lg">
              <a
                href={`tel:${phone}`}
                className="w-full  flex items-center justify-center gap-2"
              >
                تلفن <PhoneIcon className="size-7" />
              </a>
            </div>
          )}
          <FullScreenDialog
            trigger={
              <div className="bg-gradient-to-br from-white via-[#acb8b0] to-[#f6f1f1] shadow-2xl p-1 ps-5 border border-black rounded-md flex items-center justify-center gap-2 cursor-pointer text-lg">
                آدرس <MapPinIcon className="size-7" />
              </div>
            }
            triggerClassName={cn(phone && !bank_card_number && 'col-span-2')}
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
                <div className="bg-gradient-to-br from-white via-[#acb8b0] to-[#f6f1f1] shadow-2xl p-1 ps-5 border border-black rounded-md flex items-center justify-center gap-2 cursor-pointer text-lg">
                  کارت <CreditCardIcon className="size-7" />
                </div>
              }
              triggerClassName=""
            >
              <BankCard cardOwnerName={name} cardNumber={bank_card_number} />
            </FullScreenDialog>
          )}
        </div>
        <br />
        <ReserveAppointmentButton
          mobile={mobile}
          className="relative text-base font-bold w-full sm:w-3/4 h-14 bg-gradient-to-br from-white via-[#acb8b0] to-[#f6f1f1] py-1 px-2 text-black border border-black rounded-full"
        />
        <br />
        <div className="list-none w-3/4 flex gap-3 items-center justify-center">
          {instagram && (
            <SocialMediaLink
              platform="instagram"
              username={instagram}
              className="bg-gradient-to-br from-white via-[#acb8b0] to-[#f6f1f1] shadow-2xl border border-black border-dashed rounded-full size-14 p-3 active:scale-95"
            >
              <InstagramIcon />
            </SocialMediaLink>
          )}
          {whatsapp && (
            <SocialMediaLink
              platform="whatsapp"
              username={whatsapp}
              className="bg-gradient-to-br from-white via-[#acb8b0] to-[#f6f1f1] shadow-2xl border border-black border-dashed rounded-full size-14 p-3 active:scale-95"
            >
              <WhatsappIcon />
            </SocialMediaLink>
          )}
          {telegram && (
            <SocialMediaLink
              platform="telegram"
              username={telegram}
              className="bg-gradient-to-br from-white via-[#acb8b0] to-[#f6f1f1] shadow-2xl border border-black border-dashed rounded-full size-14 p-3 active:scale-95"
            >
              <TelegramIcon />
            </SocialMediaLink>
          )}
        </div>
        {introduction && (
          <div className="w-full p-3 border-t">
            <p className="text-justify text-lg break-word">{introduction}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Parmis;
