import { CardsCategoryEnum } from '@card/utils/enums';

const cardRoutes = Object.freeze({
  dashboard: '/card/dashboard',
  myCards: '/card/my-cards',
  demo: '/card/demo',
  demo_artistCards_cardId: `/card/demo/${CardsCategoryEnum.artistCards}/:cardId`,
  demo_salonCards_cardId: `/card/demo/${CardsCategoryEnum.salonCards}/:cardId`,
  card_config_artist: `/card/card-config/${CardsCategoryEnum.artistCards}`,
  card_config_salon: `/card/card-config/${CardsCategoryEnum.salonCards}`,
  card_config_artist_cardId: `/card/card-config/${CardsCategoryEnum.artistCards}/:cardId`,
  card_config_salon_cardId: `/card/card-config/${CardsCategoryEnum.salonCards}/:cardId`,
  subscription: '/card/subscription',
  payment: '/card/payment',
  payment_productId: '/card/payment/:productId',
  card_transactions: '/card/transactions',
  card_cardId: '/card/:cardId',
  salon_cardId: '/salon/:cardId',
  cardVerifyPayment: '/card-verify-payment/*',
});

export default cardRoutes;
