import { CardsCategoryEnum } from '@card/utils/enums';
import type { ICard } from '@card/utils/types';
import cardRoutes from '../routes';

export const staticDemoData: ICard = {
  id: 0,
  profile_photo: '',
  profile_banner: '',
  address: 'ایران، استان مرکزی، ساوه',
  created_at: '',
  introduction:
    'اینجا یک متن معرفی درمورد سالن یا آرایشگر است که میتوانید حرفه و شغل خود را در 200 کاراکتر معرفی کنید',
  latitude: 35.0208014444875,
  longitude: 50.363704472388335,
  link_shorten: import.meta.env.VITE_APP_SITE_URL + cardRoutes.dashboard,
  mobile: '09982158550',
  name: 'نام و نام خانوادگی',
  name_work: 'عنوان شغلی',
  phone: '08691009185',
  type: 0,
  user_id: 9999999999,
  instagram: 'mysalona',
  telegram: 'mysalona_c',
  whatsapp: '+989982158550',
  bank_card_number: '5022-2910-9362-8376',
  city: 'ساوه',
  province: 'مرکزی',
  physycal_card_type: 'A',
  active: true,
  qrcode: '',
};
interface DataStructure {
  artistCards: {
    [key: string]: {
      name: string;
      name_work: string;
    };
  };
  salonCards: {
    [key: string]: {
      name: string;
      name_admin: string;
    };
  };
}
export const dynamicDemoData: DataStructure = {
  [CardsCategoryEnum.artistCards]: {
    1: {
      name: 'پارمیدا محمدی',
      name_work: 'آرایشگر',
    },
    2: {
      name: 'رستا نامجو',
      name_work: 'میکاپ آرتیست',
    },
    3: {
      name: 'دلا نیک نام',
      name_work: 'شنیون کار',
    },
    4: {
      name: 'رویا رادفر',
      name_work: 'ناخن کار',
    },
    5: {
      name: 'دنیا بزرگمهر',
      name_work: 'کراتین کار',
    },
    6: {
      name: 'اروشا طهرانی',
      name_work: 'تتو آرتیست',
    },
    7: {
      name: 'ارتمیس رهنورد',
      name_work: 'فشیال',
    },
    8: {
      name: 'میلان مقدم',
      name_work: 'آرایشگر',
    },
    9: {
      name: 'دانیال رهنورد',
      name_work: 'آرایشگر',
    },
    10: {
      name: 'امید برازنده',
      name_work: 'آرایشگر',
    },
    11: {
      name: 'رویا سروش',
      name_work: 'ناخن کار',
    },
    12: {
      name: 'زیبا مقدم',
      name_work: 'مژه کار',
    },
    13: {
      name: 'مهتاب برازنده',
      name_work: 'آرایشگر',
    },
    14: {
      name: 'گیتی نامجو',
      name_work: 'آرایشگر',
    },
    15: {
      name: 'رادوین رهنورد',
      name_work: 'آرایشگر',
    },
    16: {
      name: 'رادین مجد',
      name_work: 'آرایشگر',
    },
    17: {
      name: 'کوروش برازنده',
      name_work: 'آرایشگر',
    },
    18: {
      name: 'راوش نیک نام',
      name_work: 'اصلاح',
    },
    19: {
      name: 'آراد رهنما',
      name_work: 'آرایشگر',
    },
    20: {
      name: 'پرهام نکویی',
      name_work: 'آرایشگر',
    },
  },
  [CardsCategoryEnum.salonCards]: {
    1: {
      name: 'سالن زیبایی تاج',
      name_admin: 'اریکا آرامش',
    },
    2: {
      name: 'vip سالن زیبایی',
      name_admin: 'دنیا نیک خواه',
    },
    3: {
      name: 'سالن زیبایی پرتو',
      name_admin: 'آرام درخشنده',
    },
    4: {
      name: 'سالن زیبایی پینکی',
      name_admin: 'اروشا مقدم',
    },
    5: {
      name: 'سالن زیبایی لیلیوم',
      name_admin: 'آذر یادگار',
    },
  },
};
