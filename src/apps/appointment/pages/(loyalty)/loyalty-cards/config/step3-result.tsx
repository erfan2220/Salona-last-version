import { ILoyaltyCardDTO } from '@/apps/appointment/utils/types';
import LoyaltyCardTemplate from '../+components/LoyaltyCardTemplate';

type Props = {
  data: ILoyaltyCardDTO;
  selectedCustomerName: string;
};

const Step3Result = ({ data, selectedCustomerName }: Props) => {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center gap-5 mt-8 mb-28">
      <p className="text-lg text-center">
        کارت وفاداری شما در نهایت به این صورت نمایش داده خواهد شد. در صورت تایید
        نهایی روی دکمه ثبت نهایی کلیک کنید.
      </p>
      <LoyaltyCardTemplate
        data={{
          id: 0,
          card_type: data.card_type,
          creation_time: '',
          customer_id: data.customer_id || 0,
          customer_name: selectedCustomerName,
          customer_phone_number: '',
          description_of_discount: data.description_of_discount,
          extera_description: data.extera_description,
          link: '',
          number_of_visits: data.primary_number_of_visits,
          primary_number_of_visits: data.primary_number_of_visits,
          predicted_number_of_visits: data.predicted_number_of_visits,
        }}
      />
    </div>
  );
};

export default Step3Result;
