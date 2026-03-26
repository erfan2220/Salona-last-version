import { FC } from 'react';
import { CardsCategoryEnum } from '@card/utils/enums';
import type { ICard } from '@card/utils/types';
import { Navigate } from 'react-router-dom';
import cardRoutes from '@card/routes';

import Aqua from '@card/components/Cards/Aqua';
import Daker from '@card/components/Cards/Daker';
import Elegance from '@card/components/Cards/Elegance';
import Force from '@card/components/Cards/Force';
import Frida from '@card/components/Cards/Frida';
import Glitch from '@card/components/Cards/Glitch';
import Gracias from '@card/components/Cards/Gracias';
import Harmony from '@card/components/Cards/Harmony';
import Intense from '@card/components/Cards/Intense';
import Lite from '@card/components/Cards/Lite';
import Lucide from '@card/components/Cards/Lucide';
import Luna from '@card/components/Cards/Luna';
import Mystic from '@card/components/Cards/Mystic';
import Natural from '@card/components/Cards/Natural';
import Noar from '@card/components/Cards/Noar';
import Parmis from '@card/components/Cards/Parmis';
import Pick from '@card/components/Cards/Pick';
import Prime from '@card/components/Cards/Prime';
import Romance from '@card/components/Cards/Romance';
import Taravat from '@card/components/Cards/Taravat';
import Deep from '@card/components/Cards/(salonas)/Deep';
import Cosmo from '@card/components/Cards/(salonas)/Cosmo';
import Amber from '@card/components/Cards/(salonas)/Amber';
import Midas from '@card/components/Cards/(salonas)/Midas';
import Verdant from '@card/components/Cards/(salonas)/Verdant';

interface CardsStructure {
  artistCards: { [key: string]: FC<ICard> };
  salonCards: { [key: string]: FC<ICard> };
}

const cards_obj: CardsStructure = {
  [CardsCategoryEnum.artistCards]: {
    1: Elegance,
    2: Force,
    3: Gracias,
    4: Lite,
    5: Glitch,
    6: Taravat,
    7: Romance,
    8: Mystic,
    9: Harmony,
    10: Intense,
    11: Natural,
    12: Pick,
    13: Lucide,
    14: Parmis,
    15: Noar,
    16: Daker,
    17: Prime,
    18: Aqua,
    19: Luna,
    20: Frida,
  },
  [CardsCategoryEnum.salonCards]: {
    1: Deep,
    2: Cosmo,
    3: Amber,
    4: Midas,
    5: Verdant,
  },
};

interface Props {
  category: CardsCategoryEnum;
  cardTypeId?: number | string;
  data: ICard;
}
export const CardTemplate = ({ data, category, cardTypeId }: Props) => {
  if (!cardTypeId) return;
  const Comp = cards_obj[category][cardTypeId];
  if (!Comp) return <Navigate to={cardRoutes.demo} />;
  return <Comp {...data} />;
};
