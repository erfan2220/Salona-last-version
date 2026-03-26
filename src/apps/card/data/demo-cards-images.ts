import { CardsCategoryEnum } from '@card/utils/enums';
import artistCards1 from '@card/assets/images/demo/artistCards/1.png';
import artistCards2 from '@card/assets/images/demo/artistCards/2.png';
import artistCards3 from '@card/assets/images/demo/artistCards/3.png';
import artistCards4 from '@card/assets/images/demo/artistCards/4.png';
import artistCards5 from '@card/assets/images/demo/artistCards/5.png';
import artistCards6 from '@card/assets/images/demo/artistCards/6.png';
import artistCards7 from '@card/assets/images/demo/artistCards/7.png';
import artistCards8 from '@card/assets/images/demo/artistCards/8.png';
import artistCards9 from '@card/assets/images/demo/artistCards/9.png';
import artistCards10 from '@card/assets/images/demo/artistCards/10.png';
import artistCards11 from '@card/assets/images/demo/artistCards/11.png';
import artistCards12 from '@card/assets/images/demo/artistCards/12.png';
import artistCards13 from '@card/assets/images/demo/artistCards/13.png';
import artistCards14 from '@card/assets/images/demo/artistCards/14.png';
import artistCards15 from '@card/assets/images/demo/artistCards/15.png';
import artistCards16 from '@card/assets/images/demo/artistCards/16.png';
import artistCards17 from '@card/assets/images/demo/artistCards/17.png';
import artistCards18 from '@card/assets/images/demo/artistCards/18.png';
import artistCards19 from '@card/assets/images/demo/artistCards/19.png';
import artistCards20 from '@card/assets/images/demo/artistCards/20.png';

import salonCards1 from '@card/assets/images/demo/salonCards/1.png';
import salonCards2 from '@card/assets/images/demo/salonCards/2.png';
import salonCards3 from '@card/assets/images/demo/salonCards/3.png';
import salonCards4 from '@card/assets/images/demo/salonCards/4.png';
import salonCards5 from '@card/assets/images/demo/salonCards/5.png';

interface Structure {
  artistCards: {
    [key: string | number]: string;
  };
  salonCards: {
    [key: string | number]: string;
  };
}
export const demoCardsImages: Structure = {
  [CardsCategoryEnum.artistCards]: {
    1: artistCards1,
    2: artistCards2,
    3: artistCards3,
    4: artistCards4,
    5: artistCards5,
    6: artistCards6,
    7: artistCards7,
    8: artistCards8,
    9: artistCards9,
    10: artistCards10,
    11: artistCards11,
    12: artistCards12,
    13: artistCards13,
    14: artistCards14,
    15: artistCards15,
    16: artistCards16,
    17: artistCards17,
    18: artistCards18,
    19: artistCards19,
    20: artistCards20,
  },
  [CardsCategoryEnum.salonCards]: {
    1: salonCards1,
    2: salonCards2,
    3: salonCards3,
    4: salonCards4,
    5: salonCards5,
  },
};
