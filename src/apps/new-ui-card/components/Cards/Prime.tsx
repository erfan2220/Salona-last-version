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

const Prime = ({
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
    <div className="relative bg-[#8b8b8b] text-[#3b3b3b] rounded-xl overflow-hidden border shadow-lg w-full sm:w-[450px] min-h-[50vh]">
      <div className="absolute flex items-center justify-center gap-3 top-3 start-3">
        <ShareCardLinkButton
          className="size-14 p-2 bg-[#8b8b8b] flex items-center justify-center rounded-full text-white border-4 border-white"
          link={link_shorten}
        />
        <SaveContactButton
          className="size-14 p-2 bg-[#8b8b8b] flex items-center justify-center rounded-full text-white border-4 border-white"
          contactName={name}
          phoneNumber={mobile}
        />
      </div>
      <div
        className="bg-[#f2f2f2] w-full h-[350px] rounded-b-full flex flex-col items-center justify-center gap-3 pt-5 bg-cover bg-center"
        style={{
          backgroundImage: `url(${profile_banner})`,
        }}
      >
        <p className="break-word font-nastaliq text-4xl px-10 text-center leading-[50px] border-b border-[#3b3b3b] text-[#3b3b3b] mt-5">
          {name}
        </p>
        <p className="text-2xl text-center text-[#3b3b3b] break-word">
          {name_work}
        </p>
      </div>
      <div className="relative flex flex-col items-center justify-center gap-2 w-full mx-auto p-5 -mt-5">
        <Avatar
          src={profile_photo}
          className="size-48 border-[6px] border-white relative mx-auto -mt-20"
        />
        <br />
        <ul className="list-none w-60 flex flex-wrap justify-center items-center gap-5">
          {instagram && (
            <li>
              <SocialMediaLink
                platform="instagram"
                username={instagram}
                className="bg-[#3b3b3b] text-white size-16 p-3 flex items-center justify-center rounded-full border-2 border-white"
              >
                <InstagramIcon />
              </SocialMediaLink>
            </li>
          )}
          {whatsapp && (
            <li>
              <SocialMediaLink
                platform="whatsapp"
                username={whatsapp}
                className="bg-[#3b3b3b] text-white size-16 p-3 flex items-center justify-center rounded-full border-2 border-white"
              >
                <WhatsappIcon />
              </SocialMediaLink>
            </li>
          )}
          {telegram && (
            <li>
              <SocialMediaLink
                platform="telegram"
                username={telegram}
                className="bg-[#3b3b3b] text-white size-16 p-3 flex items-center justify-center rounded-full border-2 border-white"
              >
                <TelegramIcon />
              </SocialMediaLink>
            </li>
          )}
          {bank_card_number && (
            <FullScreenDialog
              trigger={
                <li>
                  <button className="bg-[#3b3b3b] text-white size-16 p-3 flex items-center justify-center rounded-full border-2 border-white">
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
                className="bg-[#3b3b3b] text-white size-16 p-3 flex items-center justify-center rounded-full border-2 border-white"
              >
                <SmartphoneIcon className="size-full" />
              </a>
            </li>
          )}
          {phone && (
            <li>
              <a
                href={`tel:${phone}`}
                className="bg-[#3b3b3b] text-white size-16 p-3 flex items-center justify-center rounded-full border-2 border-white"
              >
                <PhoneIcon className="size-full" />
              </a>
            </li>
          )}
          <FullScreenDialog
            trigger={
              <li>
                <button className="bg-[#3b3b3b] text-white size-16 p-3 flex items-center justify-center rounded-full border-2 border-white">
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
          className="relative text-base font-bold w-full sm:w-3/4 h-14 bg-[#e5e7eb] py-1 px-2 text-[#3b3b3b] border-2 border-[#3b3b3b] rounded-full"
        />
        <br />
        {introduction && (
          <>
            <div className="w-full p-3 rounded-xl">
              <p className="text-justify text-lg break-word">{introduction}</p>
            </div>
            <br />
          </>
        )}
      </div>
    </div>
  );
};

export default Prime;
