import { useMemo } from 'react';
import { CardTemplate } from '@card/components/CardTemplate';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetUserInfo } from '@appointment/services/User';
import { CardsCategoryEnum } from '@card/utils/enums';
import type { ICardDTO } from '@card/utils/types';

type Props = {
  isArtistMode: boolean;
  data: ICardDTO;
};

const Step3Result = ({ isArtistMode, data }: Props) => {
  const {
    data: userInfo,
    isLoading: userInfoLoading,
    isError: userInfoIsError,
    error: userInfoError,
    refetch: userInfoRefetch,
  } = useGetUserInfo();
  const defaultImages = useMemo(
    () =>
      isArtistMode
        ? {
            profile_photo: `/statics-images/prof_${data.type}.jpg`,
            profile_banner: `/statics-images/banner_${data.type}.jpg`,
          }
        : {
            profile_photo: `/statics-images/prof_s_${data.type}.jpg`,
            profile_banner: `/statics-images/banner_s_${data.type}.jpg`,
          },
    [isArtistMode, data],
  );

  return (
    <div className="container mx-auto flex flex-col items-center justify-center gap-5 mt-8 mb-28">
      <p className="text-base text-[#2D0A48] font-semibold text-center">
        کارت شما در نهایت به این صورت نمایش داده خواهد شد. در صورت تایید نهایی
        روی دکمه ثبت نهایی کلیک کنید .
      </p>
      {userInfoIsError ? (
        <ErrorComponentFallback
          error={userInfoError}
          refetch={userInfoRefetch}
        />
      ) : userInfoLoading ? (
        <div className="flex flex-col gap-2">
          <Skeleton className="w-full sm:w-[450px] h-[550px]" />
        </div>
      ) : (
        <CardTemplate
          category={
            isArtistMode
              ? CardsCategoryEnum.artistCards
              : CardsCategoryEnum.salonCards
          }
          cardTypeId={data.type}
          data={{
            ...data,
            active: true,
            id: 0,
            user_id: userInfo?.current_user.id || 0,
            created_at: new Date().toISOString(),
            name:
              (isArtistMode ? userInfo?.current_user.name : data.name) || '',
            name_admin: data.name_admin || userInfo?.current_user.name || '',
            mobile: userInfo?.current_user.phone_number || '',
            profile_photo:
              typeof data.profile_photo === 'string'
                ? !data.profile_photo || data.profile_photo === 'default'
                  ? defaultImages.profile_photo
                  : `${import.meta.env.VITE_CARD_API_URL}/${data.profile_photo}`
                : URL.createObjectURL(data.profile_photo),
            profile_banner:
              typeof data.profile_banner === 'string'
                ? !data.profile_banner || data.profile_banner === 'default'
                  ? defaultImages.profile_banner
                  : `${import.meta.env.VITE_CARD_API_URL}/${data.profile_banner}`
                : URL.createObjectURL(data.profile_banner),
            link_shorten: '',
            qrcode: '',
          }}
        />
      )}
    </div>
  );
};

export default Step3Result;
