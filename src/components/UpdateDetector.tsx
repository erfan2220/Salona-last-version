import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { useGetVersion } from '@/services/Account';
import { version } from '@package.json';
import {
  ArrowLeftIcon,
  RefreshCcwIcon,
  ReplaceAllIcon,
  XIcon,
} from 'lucide-react';
import { Alert } from './ui/alert-dialog';
import maintenanceVector from '@appointment/assets/images/maintenance-vector.svg';
import { useRegisterSW } from 'virtual:pwa-register/react';

const UpdateDetector = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [reloadLoading, setReloadLoading] = useState(false);
  const { data, isLoading, isError } = useGetVersion();
  const {
    needRefresh: [swNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    immediate: true,
  });

  const forceReloadHandler = async () => {
    setReloadLoading(true);
    try {
      // If service worker update is available
      if (swNeedRefresh) {
        await updateServiceWorker(true);
      }

      // Clear all caches
      if ('caches' in window) {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((name) => caches.delete(name)));
      }

      // Unregister and reload
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const registration of registrations) {
          await registration.unregister();
        }
      }

      // Reload after a short delay
      setTimeout(() => {
        window.location.reload();
      }, 500);
    } catch (error) {
      console.error('Update failed:', error);
      setReloadLoading(false);
    }
  };
  const showChangesHandler = () => {
    const featuresHTMLString =
      data?.new_features && data.new_features.length > 0
        ? `<div><p class="font-bold mb-2">ویژگی‌های جدید</p> <ul class="list-disc pr-5"> ${data.new_features
            .map((f) => `<li>${f}</li>`)
            .join('')} </ul></div>`
        : '';
    const bugfixesHTMLString =
      data?.bugfixes && data.bugfixes.length > 0
        ? `<div><p class="font-bold mb-2">بهبود‌ها - رفع ایرادات</p> <ul class="list-disc pr-5"> ${data.bugfixes
            .map((f) => `<li>${f}</li>`)
            .join('')} </ul></div>`
        : '';
    Alert.fire({
      html: `<div class="flex flex-col text-justify gap-4 text-sm leading-6">${featuresHTMLString}${bugfixesHTMLString}</div>`,
    }).then(() => forceReloadHandler());
  };
  useEffect(() => {
    if (data) setIsVisible(swNeedRefresh || data.version !== version);
  }, [swNeedRefresh, data]);
  if (data?.server_update)
    return (
      <div className="fixed top-0 right-0 p-5 z-[99999] bg-white h-[100dvh] w-full flex flex-col items-center justify-center gap-3">
        <img
          src={maintenanceVector}
          className="w-4/5 max-w-80"
          data-aos="fade-down"
        />
        <br />
        <h1
          className="font-bold text-2xl bg-gradient-to-l from-[#E902FE] via-primary to-[#65489B] text-transparent bg-clip-text animate-gradient"
          data-aos="fade-down"
          data-aos-delay="200"
        >
          در حال بروزرسانی
        </h1>
        <p className="text-center leading-7 mb-3">
          ما در حال اعمال تغییراتی هستیم تا تجربه بهتری برای شما ایجاد کنیم.
          لطفاً کمی بعد دوباره سر بزنید. <br /> از شکیبایی شما سپاسگزاریم.
        </p>
        <Button onClick={forceReloadHandler} isLoading={reloadLoading}>
          بارگذاری مجدد
          <RefreshCcwIcon />
        </Button>
      </div>
    );
  // Hide in dev mode because the version always is changing
  if (
    import.meta.env.MODE === 'development' ||
    window.location.origin === 'https://testapp.mysalona.ir' ||
    isLoading ||
    isError ||
    !data ||
    !isVisible
  )
    return null;
  return (
    <div
      className="w-full p-3 text-sm flex items-center justify-between gap-5 fixed top-0 start-0 z-[150] bg-white shadow-2xl"
      data-aos="fade-down"
    >
      <div className="flex flex-col">
        <p className="text-justify">
          <b>توجه:</b> نرم‌افزار شما نیاز به بروزرسانی دارد. جهت بهبود عملکرد و
          بروزرسانی روی دکمه مقابل کلیک کنید.
        </p>
        <p className="flex items-center gap-2">
          نسخه فعلی: <b className="text-primary">{version}</b>
          <ArrowLeftIcon className="size-4" />
          نسخه جدید: <b className="text-primary">{data.version}</b>
        </p>
      </div>
      <div className="flex flex-col sm:flex-row-reverse gap-2">
        <Button onClick={forceReloadHandler} isLoading={reloadLoading}>
          بروزرسانی
          <RefreshCcwIcon />
        </Button>
        {((data.new_features && data.new_features.length > 0) ||
          (data.bugfixes && data.bugfixes.length > 0)) && (
          <Button
            variant="outline"
            className="border-primary text-primary"
            size="sm"
            onClick={showChangesHandler}
          >
            مشاهده تغییرات <ReplaceAllIcon />
          </Button>
        )}
        <Button size="sm" variant="outline" onClick={() => setIsVisible(false)}>
          بستن <XIcon />
        </Button>
      </div>
    </div>
  );
};

export default UpdateDetector;
