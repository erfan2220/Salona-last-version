import { useParams } from 'react-router-dom';
import CompletePayment from './+components/complete-payment';
import Products from './+components/products';
import TopNavLayout from '@card/layouts/TopNavLayout';

const Payment = () => {
  const { productId } = useParams();
  return (
    <TopNavLayout>
      <div className="max-w-[768px] mx-auto space-y-3 text-justify md:text-right leading-8 px-5 pt-20 pb-32">
        {productId ? <CompletePayment productId={productId} /> : <Products />}
      </div>
    </TopNavLayout>
  );
};

export default Payment;
