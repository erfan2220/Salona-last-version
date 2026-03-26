import { useEffect, useState } from 'react';
import {
  messaging,
  getFCMToken,
  checkNotificationRequirements,
} from '@/firebaseConfig';
import {
  onMessage,
  isSupported as fireBaseIsSupported,
} from 'firebase/messaging';
import { useGetUserInfo } from '@appointment/services/User';
import {
  useCheckSubscriptionUserNotification,
  useSubscribeUserNotification,
} from '@appointment/services/Notification';

const useFirebaseNotifier = () =>
{
  const [currentFCMToken, setCurrentFCMToken] = useState<string>();
  const { data: userInfo } = useGetUserInfo();
  // ============================================
  // =============== Subscribe ==================
  // ============================================
  const { mutateAsync: subscribeUserNotification } =
    useSubscribeUserNotification();
  const subscribeUserNotificationHandler = async () => {
    try {
      const checkRequirements = await checkNotificationRequirements();
      if (!checkRequirements.status) {
        return console.error(
          checkRequirements.message ?? 'خطا در بررسی پیش نیازهای اعلان ها',
        );
      }
      const currentPermission = Notification.permission;
      let permission = currentPermission;
      if (currentPermission === 'default') {
        permission = await Notification.requestPermission();
      }
      if (permission === 'granted') {
        if (currentFCMToken) {
          await subscribeUserNotification(
            {
              endpoint: currentFCMToken,
              phone_number: userInfo?.current_user.phone_number,
            },
            {
              onSuccess: async (response) => {
                if (response.status >= 200 && response.status < 300) {
                  console.log('اعلان‌ها با موفقیت برای شما فعال شدند');
                }
              },
            },
          );
        } else {
          console.error('خطا در فعالسازی اعلان‌ها. توکن معتبر نیست');
        }
      } else {
        console.error(
          'دسترسی به اعلان‌ها برای شما فعال نشده‌است. لطفا از طریق تنظیمات آن را فعال نمایید',
        );
      }
    } catch (error) {
      console.error('خطا در فعالسازی اعلان‌ها. لطفا مجددا تلاش نمایید', error);
    }
  };
  // ============================================
  // =========== Check Subscription =============
  // ============================================
  const { data: checkSubscriptionUserNotificationData } =
    useCheckSubscriptionUserNotification({
      endpoint: currentFCMToken,
      phone_number: userInfo?.current_user.phone_number,
    });
  useEffect(() => {
    if (!checkSubscriptionUserNotificationData?.subscribed)
      subscribeUserNotificationHandler();
  }, [checkSubscriptionUserNotificationData]);
  // ============================================
  const initializeFCM = async () => {
    try {
      // Notifier doesn't work in local development mode
      if (import.meta.env.MODE === 'development') return;
      const checkRequirements = await checkNotificationRequirements();
      if (!checkRequirements.status) return;
      const currentPermission = Notification.permission;
      if (currentPermission === 'granted') {
        const FCMToken = await getFCMToken();
        setCurrentFCMToken(FCMToken);
      } else if (currentPermission !== 'denied') {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          const FCMToken = await getFCMToken();
          setCurrentFCMToken(FCMToken);
        }
      }
    } catch (error) {
      console.error('Error in initializeFCM:', error);
    }
  };
  const initializeFirebase = async () => {
    const isSupported = await fireBaseIsSupported();
    if (isSupported && messaging) {
      initializeFCM();
      onMessage(messaging, async (payload) => {
        // console.log('In App message received::', payload);
        const url = payload.data?.url;
        const notification = new Notification(
          payload.notification?.title ?? 'سالونا',
          {
            body: payload.notification?.body ?? 'شما یک پیام جدید دارید',
            icon: '/pwa-96x96.png',
            badge: '/notif-96x96.png',
          },
        );
        if (url && notification) {
          notification.onclick = (event) => {
            event.preventDefault();
            window.open(url, '_blank');
          };
        }
      });
    }
  };
  useEffect(() => {
    initializeFirebase();
  }, []);
};

export default useFirebaseNotifier;
