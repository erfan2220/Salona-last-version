import { AbilityActionEnum } from "./enums";

export interface IRegisterForm {
  name: string;
  phone_number: string;
  referral_code: string;
  first_question_answer: string;
  second_question_answer: string;
  first_question: string;
  second_question: string;
}
export interface ILoginForm {
  phone_number: string;
}
export interface IOTPForm {
  phone_number: string;
  otp_code: string;
}
export interface IUser {
  id: number;
  name: string;
  phone_number: string;
  profile_picture: string | null;
  sms_balance: number;
  score: number;
  services: string[];
  businesscard_link: string;
  user_id: string;
}
export interface IUserAbility {
  ability_action: AbilityActionEnum;
  active: boolean;
  ability_expire_time: string;
  remaining_time: number | "bonus" | "Expired";
}
export interface IAppointment {
  id?: string;
  Done: boolean;
  name: string;
  date: string;
  time: string;
  description: string;
  service: string;
  send_reminder_sms: boolean;
  send_reminder_sms_pattern: string | null;
  repair_reminder_days: number | null;
  send_repair_sms: boolean;
  repair_sms_pattern: string | null;
  // On Add Only
  send_sms: boolean;
  pattern: string | null;
  sms_card_link: string | null;
  phone_number: string;
  // On Edit Only
  send_sms_after_edit: boolean;
  pattern_after_edit: string | null;
}
export interface IAppointmentDetail {
  id: string;
  profile_picture: string | null;
  name: string;
  date: string;
  time: string;
  description: string;
  phone_number: string;
  service: string;
}
export interface ICustomer {
  id?: number;
  name: string;
  phone_number: string;
  customer_date_of_birth?: string;
  description?: string;
  profile_picture?: string;
  customer_type?: string;
}

export interface INewCustomer {
  name: string;
  phone_number: string;
  birth_date?: string;
  customer_type?: string;
  description?: string;
  profile_picture?: string;
}

export interface INewApiResponse {
  customer: {
    id: number;
    name: string;
    phone_number: string;
    customer_type: string;
    description: string;
    profile_picture: string;
  };
  message: string;
}
export interface IProduct {
  id: number;
  name: string;
  price: number;
  price_after_discount: number | null;
  tax: number;
  banner: string;
  enabled: boolean;
}
export interface ITransaction {
  RefID: string | null;
  finished: "unsuccessful" | "successful" | "incomplete";
  product_id: number;
  product_name: string;
  product_price: number;
  transaction_id: number;
  transaction_time: string;
}
export interface IGroupDiscount {
  customer_ids: number[];
  amount: number | string;
  service: string;
  days: number | string;
  pattern: string | null;
  sms_card_link: string | null;
}
export interface ILoyaltySMS {
  customer_ids: number[];
  pattern: string | null; // From api list dynamically
  sms_card_link: string | null;
}
export interface IRepair {
  appointment_id: number;
  id: number;
  jalali_date: string;
  name: string;
  phone_number: string;
  send_sms: boolean;
  service: string;
}
export interface ISMSTransaction {
  amount: number;
  date_time: string;
  description: string;
  receiver: string;
  transaction_id: number;
}
export interface ITicket {
  id: number;
  created_at: string;
  content: string;
  subject: string;
  is_open: boolean;
}
export interface ISingleTicket extends ITicket {
  replies: Array<
    | {
        content: string;
        date_time: string;
        id: number;
        type: "user_reply";
        user_id: number;
      }
    | {
        content: string;
        date_time: string;
        id: number;
        type: "super_user_reply";
        user_name: string;
      }
  >;
  user: IUser;
}
export interface IReserveAppointmentDTO {
  name: string;
  description: string;
  service: string;
  artist_id: number;
}
export interface IReservedAppointment {
  id: number;
  Done?: boolean;
  confrimed: boolean;
  creation_time: string;
  description: string;
  jalali_date: string;
  jalali_time: string;
  name: string;
  phone_number: string;
  service: string;
}
export interface ISMSPattern {
  id: string;
  text: string;
  smsCount: number;
}
export interface IShareGiftCardForm {
  amount: string;
  days: string;
  service: string;
  text: string;
}
export interface ILoyaltyCard {
  id: number;
  card_type: number;
  creation_time: string;
  customer_id: number;
  customer_name: string;
  customer_phone_number: string;
  description_of_discount: string;
  extera_description: string;
  link: string;
  number_of_visits: number;
  predicted_number_of_visits: number;
  primary_number_of_visits: number;
}
export interface ILoyaltyCardDTO {
  id?: number;
  customer_id: number | "";
  card_type: number;
  predicted_number_of_visits: number;
  primary_number_of_visits: number;
  description_of_discount: string;
  extera_description: string;
}
export interface ILoyaltyCardTemplateProps {
  data: ILoyaltyCard;
  onEmptyItemsClick?: () => void;
  isEmptyLoading?: boolean;
  onFillItemsClick?: (index: number) => void;
  isFillLoading?: boolean;
}
export interface ISurveyAnswers {
  question_1: number | null;
  question_2: number | null;
  question_3: number | null;
  question_4: number | null;
  question_5: number | null;
  question_6: number | null;
  question_7: number | null;
  question_8: number | null;
  question_9: number | null;
  question_10: number | null;
  final_comment: string | null;
}
export interface ISurvey extends ISurveyAnswers {
  id: number;
  average_score_percent: number;
  complete: boolean;
  created_at: string;
  customer_name: string;
  customer_phone_number: string;
  link: string;
  user_id: number;
  question_form: number;
}
export interface IAccounting {
  id?: number;
  amount: number | string;
  date: string;
  description: string;
}
export interface IAccountingTransaction extends IAccounting {
  type: "income" | "expense";
}
export interface IRangeDates {
  startDate: string;
  endDate: string;
}
export type ChartsReportType =
  | "dailyIncomes"
  | "dailyExpenses"
  | "dailyCombination"
  | "yearlyMonthToMonth"
  | "general";
export type PersonelStatusType =
  | "all"
  | "pending"
  | "accepted"
  | "rejected"
  | "canceled";
export interface IPersonel {
  personel_id: number;
  accessibilities: number[];
  canceled_time: string | null;
  created: string;
  decision_time: string | null;
  personel_name: string;
  personel_phone: string;
  status: PersonelStatusType;
}
export interface IAdminPersonel {
  admin_id: number;
  accessibilities: number[];
  admin_name: string;
  admin_phone: string;
  canceled_time: string | null;
  created: string;
  decision_time: string | null;
  status: PersonelStatusType;
}
export interface IPersonelAccess {
  1: "add_appointment";
  2: "get_appointment";
  3: "edit_appointment";
  4: "cancel_appointment";
  5: "customers_club";
  6: "sms_balance_view";
  7: "loyalty";
  8: "discount_sms";
  9: "market";
  10: "survey";
  11: "accountant_enter_and_edit";
  12: "accountant_check";
}
export const personelAccessTranslate = {
  1: "افزودن نوبت",
  2: "مشاهده نوبت‌ها",
  3: "ویرایش نوبت",
  4: "لغو نوبت",
  5: "باشگاه مشتریان",
  6: "مشاهده موجودی پیامک",
  7: "وفاداری",
  8: "پیامک تخفیف",
  9: "خرید اشتراک",
  10: "نظرسنجی",
  11: "افزودن / ویرایش حسابداری",
  12: "بررسی حسابداری",
};
export interface IReceivedDiamond {
  amount: number;
  got_for: string;
  creation_time: string;
}
export interface IUsedDiamond {
  amount: number;
  prize: string;
  got_for: string;
  creation_time: string;
}
export interface IPrize {
  active: boolean;
  name: string;
  score: number;
}
export interface IScoreOpportunity {
  active: boolean;
  description: string;
  name: string;
  score: number;
}
export type AppointmentHistoryKeyType = "today" | "tomorrow" | "two_next_day";
export interface IPlayList {
  id: string;
  title: string;
  musics: Array<{
    id: string;
    addrress: string;
  }>;
}

export interface IAcademyCategory {
  [category: string]: {
    [videoTitle: string]: string[] | IAcademyCategory;
  };
}

export type ISubmitFeeling = {
  feeling: number;
};

export type IGetFarsiQuotes = {
  [author: string]: string;
};

export type NewPurchaseType = {
  id: number;
  picture: string;
  title: string;
  realPrice?: string;
  priceWithDiscount: string;
  currency: string;
  borderColor1: string;
  borderColor2: string;
  color1: string;
  color2: string;
};
