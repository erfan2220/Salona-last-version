import { Button } from '@/components/ui/button';
import { useGetUserInfo } from '@appointment/services/User';
import toast from 'react-hot-toast';
import inviteFriendsVector from '@appointment/assets/images/invite-friends.svg';

const InviteFriends = () => {
  const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();
  const shareInviteLinkHandler = () => {
    if (userInfo?.current_user?.user_id) {
      const link = `${import.meta.env.VITE_APP_SITE_URL}/register?ref=${
        userInfo.current_user.user_id
      }`;
      if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) {
        navigator
          .share({
            title: 'دعوت از دوستان',
            text: `دوست جدید سالونا، سلام!
برای پیوستن به سالونا، با استفاده از لینک زیر ثبت نام کنید تا تخفیف‌ها و سرویس‌های ویژه ما را دریافت نمایید.
${link}`,
          })
          .catch((error) => {
            // alert('خطا در اشتراک گذاری اطلاعات. لطفا مجددا تلاش نمایید');
            console.error('Error sharing:', error);
          });
      } else {
        navigator.clipboard
          .writeText(link)
          .then(() => {
            toast.success('لینک با موفقیت کپی شد');
          })
          .catch((error) => {
            toast.error('خطا در کپی کردن لینک. لطفا مجددا تلاش نمایید');
            console.error('Error copying text:', error);
          });
      }
    } else {
      toast.error('خطا در دریافت شناسه کاربری پروفایل. لطفا مجددا تلاش نمایید');
    }
  };
  return (
    <div className="min-h-screen">
      <div className="relative flex flex-col items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-screen py-16">
        <img
          src={inviteFriendsVector}
          className="w-60 lg:w-72 h-auto mb-10"
          data-aos="fade-down"
        />
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-down"
          data-aos-delay="150"
        >
          دعوت از دوستان
        </p>
        <div className="max-w-[768px] mx-auto p-5 space-y-10 text-center leading-8">
          <p data-aos="fade-down" data-aos-delay="200">
            لینک دعوت به <b>سالونا</b> را برای دوستان‌تان بفرستید تا با ثبت نام
            آنها <b>50 SMS</b> هدیه دریافت نمایید.
          </p>
          <div
            className="flex items-center justify-center"
            data-aos="fade-down"
            data-aos-delay="250"
          >
            <Button
              onClick={shareInviteLinkHandler}
              isLoading={userInfoLoading}
            >
              اشتراک گذاری لینک
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InviteFriends;
