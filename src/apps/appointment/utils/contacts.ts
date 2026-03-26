import { browserName, isMobile, fullBrowserVersion } from 'react-device-detect';
import { Alert } from '@/components/ui/alert-dialog';
import safariVector from '@/assets/images/safari.svg';
import toast from 'react-hot-toast';

const errorMessagesMap: Record<string, string> = {
  Safari: '14.5 یا بالا تر',
  'Mobile Safari': '14.5 یا بالا تر',
  Chrome: '80 یا بالا تر',
  Opera: '57 یا بالا تر',
  'Samsung Internet': 'بیشتر از 14.0 و کمتر از 21.0',
  // Firefox: "",
  // Edge: "",
  // 'Internet Explorer': "",
  // IE: "",
  // Unknown: '',
};
const safariDescriptions = `<p class="text-lg font-bold mb-3">آموزش فعال کردن دسترسی به مخاطبین در مرورگر Safari</p>
<ul class="list-decimal pr-8 text-start text-base space-y-2 leading-7">
  <li>ابتدا وارد تنظیمات یا <b>Setting</b> شوید.</li>
  <li>کلمه <b>"Safari"</b> را جست‌وجو کنید.</li>
  <li>در صفحه نمایش داده شده، گزینه <div class="inline-flex items-center gap-2 bg-gray-100 py-0.5 px-1 border shadow rounded-md text-sm">Safari <img src=${safariVector} alt="safari" class="w-6" /></div> را انتخاب نمایید.</li>
  <li>سپس در بخش انتهایی صفحه، گزینه <b>"Advanced"</b> را انتخاب نمایید.</li>
  <li>در صورتی که که نسخه iOS شما بیشتر از 17 می‌باشد <br/> گزینه <b>"Feature Flags"</b> <br/> و اگر از نسخه 16 یا کمتر استفاده میکنید <b>"Experimental Features"</b> را انتخاب نمایید.</li>
  <li>در مرحله نهایی گزینه <b>"Contact Picker API"</b> را فعال نموده و مجددا وارد اپلیکیشن شوید.</li>
</ul>`;
export const handleNotSupportedContactsError = (): 'alert' | 'toast' => {
  if (!isMobile) {
    toast.error('انتخاب مخاطبین فقط در موبایل امکان پذیر میباشد.');
    return 'toast';
  }
  const supportVersion = errorMessagesMap[browserName];
  Alert.fire({
    icon: 'info',
    html: `
      ${
        browserName === 'Safari' || browserName === 'Mobile Safari'
          ? safariDescriptions
          : '<p class="text-lg mb-3">انتخاب مشتریان از مخاطبین در نسخه فعلی مرورگر شما پیشتیبانی نمیشود.</p>'
      }
      ${
        supportVersion
          ? `<p class="mt-3">جهت استفاده از مخاطبین در مرورگر <b>${browserName}</b> میبایست از نسخه‌های <b>${supportVersion}</b> استفاده نمایید.</p><p class="text-lg mt-1">نسخه فعلی مرورگر شما: <b>${fullBrowserVersion}</b></p>`
          : ''
      }`,
    cancelButtonText: 'مشاهده جزئیات بیشتر',
    showCancelButton: true,
  }).then((result) => {
    if (result.isDismissed) {
      Alert.fire({
        icon: 'info',
        html: `<p class="text-base mb-3 font-bold"> جهت استفاده از مخاطبین در مرورگر <b>${browserName} (نسخه: ${fullBrowserVersion})</b> با توجه به لیست زیر می‌توانید آن را بروزرسانی نموده یا با مرورگری دیگر وارد شده و مجددا امتحان نمایید.</p>
<ul class="text-start text-base space-y-2 leading-7">
  <li>✅ Chrome Android (نسخه 80 و بیشتر)</li>
  <li>✅ Opera Android (نسخه 57 و بیشتر)</li>
  <li>✅ Samsung Internet (نسخه‌های بیشتر از 14.0 و کمتر از 21.0)</li>
  <li>✅ WebView Android (نسخه 80 و بیشتر)</li>
  <li>❌ WebView on iOS</li>
  <li>❌ Firefox for Android</li>
</ul>`,
      });
    }
  });
  return 'alert';
};
