
import { FirebaseApp, initializeApp } from 'firebase/app';
// import { getAnalytics } from 'firebase/analytics';
import {
    getMessaging,
    getToken,
    isSupported,
    Messaging,
} from 'firebase/messaging';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: 'AIzaSyA4tONYizVYn2gtmar48bQfv8YTTuzRJU4',
    authDomain: 'salona-8e174.firebaseapp.com',
    projectId: 'salona-8e174',
    storageBucket: 'salona-8e174.firebasestorage.app',
    messagingSenderId: '336749753638',
    appId: '1:336749753638:web:dcf886e1289f39ef267de7',
    measurementId: 'G-ZFYBE6DDDH',
};

let app: FirebaseApp | undefined;
let messaging: Messaging | undefined;
const isInAppBrowser = /Instagram|Telegram|FBAN|FBAV/i.test(
    navigator.userAgent,
);
if (!isInAppBrowser) {
    try {
        app = initializeApp(firebaseConfig);
        messaging = getMessaging(app);
        // getAnalytics(app);
    } catch (error) {
        console.error('Firebase initialization error', error);
    }
}

const checkNotificationRequirements = async () => {
    const isSupportedMessaging = await isSupported();
    if (isInAppBrowser || !isSupportedMessaging || !('PushManager' in window)) {
        return {
            status: false,
            message:
                'قابلیت Push notifications در مرورگر شما پشتیبانی نمیشود. لطفا با مرورگری دیگر وارد شده و مجددا تلاش نمایید',
        };
    }
    if (!('serviceWorker' in navigator)) {
        return {
            status: false,
            message:
                'قابلیت Service workers در مرورگر شما پشتیبانی نمیشود. لطفا با مرورگری دیگر وارد شده و مجددا تلاش نمایید',
        };
    }
    return {
        status: true,
    };
};
const getFCMToken = async () => {
    try {
        if (isInAppBrowser || !messaging) {
            console.error(
                'قابلیت Push notifications در مرورگر شما پشتیبانی نمیشود. لطفا با مرورگری دیگر وارد شده و مجددا تلاش نمایید',
            );
            return;
        }
        const token = await getToken(messaging, {
            vapidKey: import.meta.env.VITE_VAPID_PUBLIC_KEY,
        });
        return token;
    } catch (error) {
        console.error('خطا در دریافت یا ساخت توکن اعلان‌ها', error);
    }
};

export { messaging, getFCMToken, checkNotificationRequirements };
