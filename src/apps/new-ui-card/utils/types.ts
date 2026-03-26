export interface ICard {
  address: string;
  created_at: string;
  id: number;
  instagram: string;
  introduction: string;
  latitude: number;
  link_shorten: string;
  longitude: number;
  mobile: string;
  name: string;
  phone: string;
  profile_banner: string;
  profile_photo: string;
  qrcode: string;
  telegram: string;
  type: number;
  user_id: number;
  whatsapp: string;
  name_work?: string;
  name_admin?: string;
  bank_card_number: string;
  city: string;
  province: string;
  physycal_card_type: string;
  active: boolean;
}
export interface ICardDTO {
  name: string;
  phone: string;
  address: string;
  latitude: number;
  longitude: number;
  type: number;
  city: string;
  province: string;
  physycal_card_type: string;
  profile_photo: File | string;
  profile_banner: File | string;
  introduction: string;
  bank_card_number: string;
  telegram: string;
  whatsapp: string;
  instagram: string;
  // Salon Cards
  name_admin?: string;
  // Artist Cards
  name_work?: string;
}
export interface ICardListItem {
  address: string;
  artist_or_salon: 'artist' | 'salon';
  created_at: string;
  id: number;
  latitude: number;
  link_shorten: string;
  longitude: number;
  mobile: string;
  name: string;
  name_work: string;
  profile_photo: string;
  qrcode: string;
  type: number;
}
export interface ICardActionBodies {
  card_id: number | string;
  artist_or_salon: 'artist' | 'salon';
}
export interface IUser {
  unique_id: string;
  user_id: number;
  user_name: string;
  user_phone_number: string;
  user_profile_picture: string;
}
export interface IProduct {
  id: number;
  name: string;
  price: number;
  price_after_discount: number | null;
  tax: number;
}
export interface ITransaction {
  RefID: string | null;
  finished: string;
  product_id: number;
  product_name: string;
  product_price: number;
  transaction_id: number;
  transaction_time: string;
}
