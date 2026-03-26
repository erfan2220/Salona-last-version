import { useState } from 'react';
import { ILoyaltySMS, ISMSPattern } from '@appointment/utils/types';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { appointmentRoutes } from '@appointment/routes';
import toast from 'react-hot-toast';
import support from '@appointment/assets/images/support.svg';
import CustomerSelectorList from '@appointment/components/CustomerSelectorList';
import SMSPatternSelector, {
  replaceDataInSMSPattern,
} from '@appointment/components/SMSPatternSelector';
import { CheckCircleIcon, CircleHelpIcon, ScrollTextIcon } from 'lucide-react';
import { PageLoading } from '@/components/PageLoading';
import { Alert } from '@/components/ui/alert-dialog';
import smsSwalVector from '@appointment/assets/images/sms-swal-vector.png';
import SMSLinkSelector from '@appointment/components/SMSLinkSelector';
import { useSendLoyaltySMSToCustomers } from '@appointment/services/Customer';
import { useGetSMSPatterns } from '@appointment/services/SMSPatterns';
import { useGetUserInfo } from '@appointment/services/User';
import { SMSPatternGroupKeyEnum } from '@/apps/appointment/utils/enums';
// import { SMSPatternGroupKeyEnum } from '../../../utils/enums';

const initialLoyaltySMS: ILoyaltySMS = {
  customer_ids: [],
  pattern: null,
  sms_card_link: null,
};

const SendLoyaltySMS = () => {
  const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();
  const { data: SMSPatterns, isLoading: SMSPatternsLoading } =
    useGetSMSPatterns();
  const [selectedSMSPattern, setSelectedSMSPattern] = useState<
    ISMSPattern | undefined
  >(undefined);
  const [showPatternModal, setShowPatternModal] = useState(false);
  // ============================================
  // ================== ADD =====================
  // ============================================
  const useFormObject = useForm({ defaultValues: initialLoyaltySMS });
  const { handleSubmit, setValue, watch } = useFormObject;
  const {
    mutate: sendLoyaltySMSToCustomers,
    isPending: sendLoyaltySMSToCustomersPending,
  } = useSendLoyaltySMSToCustomers();
  const sendLoyaltySMSToCustomersHandler = handleSubmit((data) => {
    if (data.customer_ids.length === 0) {
      toast.error('انتخاب حداقل یکی از مشتریان الزامی میباشد.');
      return;
    }
    let currentSMSPattern = null;
    if (selectedSMSPattern) {
      currentSMSPattern = selectedSMSPattern;
    } else if (
      SMSPatterns?.[SMSPatternGroupKeyEnum.Loyalty] &&
      SMSPatterns[SMSPatternGroupKeyEnum.Loyalty].length > 0
    ) {
      currentSMSPattern = SMSPatterns[SMSPatternGroupKeyEnum.Loyalty][0];
    }
    if (!currentSMSPattern) {
      toast.error('انتخاب حداقل یکی از الگوهای پیامکی الزامی میباشد.');
      return;
    }
    Alert.fire({
      imageUrl: smsSwalVector,
      imageHeight: 150,
      html: `<div class="text-base">
        <p class='mb-5 font-bold text-lg'>آیا اطلاعات زیر را تایید میکنید؟</p>
        <p class="font-bold text-start mb-2">متن پیام:</p>
        <div class="text-start"><p>${replaceDataInSMSPattern(
          currentSMSPattern.text,
          {
            smsCardLink: data.sms_card_link,
            artistName: userInfo?.current_user.name,
            phoneNumber: userInfo?.current_user.phone_number,
          },
        )}</p></div>
        <p class="text-start my-2">
          <b>تعداد مشتریان دریافت کننده پیامک:</b> 
          ${data.customer_ids.length}
        </p>
        <p class="text-start my-2">
          <b>تعداد کسر پیامک‌ها:</b> 
          ${data.customer_ids.length * currentSMSPattern.smsCount}
          <br/>
          <small>(${currentSMSPattern.smsCount} پیامک به ازای هر نفر)</small>
        </p>
      </div>`,
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed) {
        sendLoyaltySMSToCustomers({
          ...data,
          pattern: currentSMSPattern.id,
        });
      }
    });
  });
  // ============================================
  const selectedCustomerIds = watch('customer_ids');
  // ============================================
  return (
    <div className="min-h-screen flex flex-col pb-16">
      <PageLoading show={SMSPatternsLoading || userInfoLoading} />
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          ارسال پیامک وفاداری
        </p>
      </div>
      <img
        src={support}
        className="w-52 lg:w-64 h-auto mx-auto -translate-y-16 -mb-16 min-h-28"
      />
      <div className="w-full max-w-3xl mx-auto flex flex-col md:flex-row flex-wrap gap-6 my-3 p-5">
        <div className="w-full rounded-lg p-2 bg-primary/15 flex flex-col border">
          <div className="flex gap-2 justify-between">
            <div className="flex-1">
              <p>محتوای پیام</p>
              {watch('pattern') ? (
                <p className="text-start text-sm mt-2">
                  <CheckCircleIcon className="text-green-500 inline size-4 me-1" />
                  انتخاب شده
                </p>
              ) : (
                <p className="text-sm text-gray-500 leading-6 mt-2">
                  <CircleHelpIcon className="inline me-1 size-5" />
                  در صورت عدم انتخاب محتوا توسط شما، سیستم الگوی اول را به صورت
                  پیشفرض در نظر خواهد گرفت.
                </p>
              )}
            </div>
            <div className="bg-white border rounded-full p-3 size-14 text-primary flex items-center justify-center">
              <ScrollTextIcon strokeWidth={1.5} className="size-full" />
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => setShowPatternModal(true)}
            className="mt-2 border-primary"
          >
            {watch('pattern') ? 'تغییر' : 'انتخاب'} محتوای پیام
          </Button>
        </div>
        <SMSPatternSelector
          data={SMSPatterns?.[SMSPatternGroupKeyEnum.Loyalty] ?? []}
          showModal={showPatternModal}
          value={watch('pattern')}
          onChange={(pt) => {
            setSelectedSMSPattern(pt);
            setValue('pattern', pt.id);
          }}
          onClose={() => setShowPatternModal(false)}
          replaceData={{
            smsCardLink: watch('sms_card_link'),
            artistName: userInfo?.current_user.name,
            phoneNumber: userInfo?.current_user.phone_number,
          }}
        />
        <SMSLinkSelector
          useFormObject={useFormObject}
          description="پیامک وفاداری به انتخاب شما میتواند حاوی لینک کارت ویزیت اختصاصی (که در سامانه کارت ویزیت ساخته‌اید) یا شماره موبایل شما باشد."
          otherOptionText="شماره موبایل"
        />
        <CustomerSelectorList
          selectedCustomerIds={selectedCustomerIds}
          onChangeIds={(newIds) => setValue('customer_ids', newIds)}
        />
      </div>
      <div className="w-full fixed bottom-0 right-0 flex items-center justify-center p-3 z-10">
        <div className="max-w-3xl flex items-center justify-end gap-5 w-full bg-white p-3 rounded-md shadow-md border-t">
          <Link to={appointmentRoutes.explore}>
            <Button variant="outline" size="lg">
              بازگشت
            </Button>
          </Link>
          <Button
            className="flex-1 max-w-40"
            size="lg"
            onClick={sendLoyaltySMSToCustomersHandler}
            isLoading={sendLoyaltySMSToCustomersPending}
          >
            ارسال SMS
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SendLoyaltySMS;
