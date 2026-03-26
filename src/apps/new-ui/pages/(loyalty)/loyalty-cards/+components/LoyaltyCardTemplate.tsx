import { FC } from 'react';
import { ILoyaltyCardTemplateProps } from '@/apps/appointment/utils/types';
import Enchant from './Enchant';
import Whisper from './Whisper';
import Radiance from './Radiance';
import Echo from './Echo';

interface CardsStructure {
  [key: string]: FC<ILoyaltyCardTemplateProps>;
}
const cards_obj: CardsStructure = {
  1: Echo,
  2: Radiance,
  3: Whisper,
  4: Enchant,
};

const LoyaltyCardTemplate = ({
  data,
  ...otherProps
}: ILoyaltyCardTemplateProps) => {
  if (!data?.card_type) return <></>;
  const Comp = cards_obj[data.card_type];
  if (!Comp) return <></>;
  return <Comp data={data} {...otherProps} />;
};

export default LoyaltyCardTemplate;
