import { useParams } from 'react-router-dom';
import CompletePayment from './+components/complete-payment';
import Products from './+components/products';
const SMSSubscription = () => {
  const { productId } = useParams();
  return (
    <div className="min-h-screen">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          خرید اشتراک
        </p>
      </div>
      <div className="max-w-[768px] mx-auto p-5 pb-24 space-y-3 text-justify md:text-right leading-8">
        {productId ? <CompletePayment productId={productId} /> : <Products />}
      </div>
    </div>
  );
};

export default SMSSubscription;
