import { TriangleAlertIcon } from 'lucide-react';
import { Link, Navigate, useMatch, useParams } from 'react-router-dom';
import { useMemo } from 'react';
import { CardsCategoryEnum } from '@card/utils/enums';
import { useGetACard } from '@card/services/Card';
import { CardTemplate } from '@card/components/CardTemplate';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { AxiosError } from 'axios';
import { PageLoading } from '@/components/PageLoading';
import { Button } from '@/components/ui/button';
import cardRoutes from '@card/routes';

const ViewCard = () => {
  const { cardId } = useParams();
  const artistMatch = useMatch(cardRoutes.card_cardId);
  const { data, isLoading, isError, error, refetch } = useGetACard({
    artist_or_salon: artistMatch ? 'artist' : 'salon',
    card_id: cardId ?? '',
  });
  const category = useMemo(
    () =>
      artistMatch
        ? CardsCategoryEnum.artistCards
        : CardsCategoryEnum.salonCards,
    [artistMatch],
  );
  const defaultImages = useMemo(
    () =>
      category === CardsCategoryEnum.artistCards
        ? {
            profile_photo: `/statics-images/prof_${data?.type}.jpg`,
            profile_banner: `/statics-images/banner_${data?.type}.jpg`,
          }
        : {
            profile_photo: `/statics-images/prof_s_${data?.type}.jpg`,
            profile_banner: `/statics-images/banner_s_${data?.type}.jpg`,
          },
    [category, data],
  );

  if ((error as AxiosError)?.status === 400) {
    return (
      <div className="min-h-screen relative p-5 md:p-10 flex flex-col gap-8 w-full items-center justify-center bg-[url('@/assets/images/bg-pattern.jpg')] bg-cover bg-center bg-opacity-0 before:absolute before:w-full before:h-full before:bg-white/70 before:-z-1">
        <div className="relative flex flex-col gap-8 items-center justify-center">
          <TriangleAlertIcon className="size-20 text-primary/50" />
          <p className="text-2xl text-center leading-10">
            کارت مورد نظر توسط صاحب آن غیرفعال شده،
            <br /> یا اعتبار آن به اتمام رسیده است.
          </p>
          <Link to={cardRoutes.demo}>
            <Button>مشاهده صفحه دمو کارت ها</Button>
          </Link>
        </div>
      </div>
    );
  }
  if ((error as AxiosError)?.status === 404) {
    return <Navigate to="/not-found" />;
  }
  return (
    <div className="min-h-screen relative p-5 md:p-10 flex flex-col gap-5 w-full items-center justify-center bg-[url('@/assets/images/bg-pattern.jpg')] bg-cover bg-center bg-opacity-0 before:absolute before:w-full before:h-full before:bg-white/70 before:-z-1">
      {isError ? (
        <div className="relative z-10">
          <ErrorComponentFallback error={error} refetch={refetch} />
        </div>
      ) : isLoading ? (
        <PageLoading show={true} />
      ) : data ? (
        <CardTemplate
          category={category}
          cardTypeId={data.type}
          data={{
            ...data,
            profile_photo:
              !data.profile_photo || data.profile_photo === 'default'
                ? defaultImages.profile_photo
                : `${import.meta.env.VITE_CARD_API_URL}/${data.profile_photo}`,
            profile_banner:
              !data.profile_banner || data.profile_banner === 'default'
                ? defaultImages.profile_banner
                : `${import.meta.env.VITE_CARD_API_URL}/${data.profile_banner}`,
          }}
        />
      ) : (
        <Navigate to="/not-found" />
      )}
    </div>
  );
};

export default ViewCard;
