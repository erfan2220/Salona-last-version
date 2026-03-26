import { useMemo } from 'react';
import { Navigate, useMatch, useParams } from 'react-router-dom';
import { CardsCategoryEnum } from '@card/utils/enums';
import { CardTemplate } from '@card/components/CardTemplate';
import { dynamicDemoData, staticDemoData } from '@card/data/demo-cards-data';
import TopNavLayout from '@card/layouts/TopNavLayout';
import cardRoutes from '@card/routes';

const DemoCard = () => {
  const { cardId } = useParams();
  const artistMatch = useMatch(cardRoutes.demo_artistCards_cardId);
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
            profile_photo: `/statics-images/prof_${cardId}.jpg`,
            profile_banner: `/statics-images/banner_${cardId}.jpg`,
          }
        : {
            profile_photo: `/statics-images/prof_s_${cardId}.jpg`,
            profile_banner: `/statics-images/banner_s_${cardId}.jpg`,
          },
    [category, cardId],
  );
  if (!cardId) return <Navigate to={cardRoutes.demo} />;
  return (
    <TopNavLayout>
      <div className="min-h-screen relative p-5 md:p-10 pt-24 flex flex-col gap-8 w-full items-center justify-center bg-[url('@/assets/images/bg-pattern.jpg')] bg-cover bg-center bg-opacity-0 before:absolute before:top-0 before:right-0 before:w-full before:h-full before:bg-white/70 before:-z-1">
        <CardTemplate
          category={category}
          cardTypeId={cardId}
          data={{
            ...staticDemoData,
            ...dynamicDemoData[category][cardId],
            ...defaultImages,
          }}
        />
      </div>
    </TopNavLayout>
  );
};

export default DemoCard;
