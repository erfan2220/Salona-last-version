import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Pagination } from '@/components/ui/pagination';
import {
  useDeleteSurveyForm,
  useGetAllSurveyForms,
  useGetSearchedSurveyForms,
  useGetSurveyAverage,
} from '@appointment/services/SurveyForm';
import { NotepadTextIcon, PlusIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { appointmentRoutes } from '@appointment/routes';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert } from '@/components/ui/alert-dialog';
import toast from 'react-hot-toast';
import CustomerSearch from '@appointment/components/CustomerSearch';
import SurveyFormListItem from './+component/SurveyFormListItem';
import { ISurvey } from '@appointment/utils/types';
import SurveyFormResponsesModal from './+component/SurveyFormResponsesModal';

const SurveyForms = () => {
  const [searchKey, setSearchKey] = useState('');
  const [selectedSurveyForDetail, setSelectedSurveyForDetail] =
    useState<ISurvey>();
  // ============================================
  // ================ READ ======================
  // ============================================
  const { data: surveyAverageData } = useGetSurveyAverage();
  const { data, isLoading, error, isError, refetch } = useGetAllSurveyForms();
  const {
    data: searchedSurveyForms,
    isLoading: searchedSurveyFormsLoading,
    isError: searchedSurveyFormsIsError,
    error: searchedSurveyFormsError,
    refetch: searchedSurveyFormsRefetch,
  } = useGetSearchedSurveyForms(searchKey);
  // ============================================
  // ================ DELETE ====================
  // ============================================
  const { mutate: deleteSurveyForm, isPending: deleteLoyaltyCardPending } =
    useDeleteSurveyForm();
  const deleteSurveyFormHandler = (sFormId: number) => {
    Alert.fire({
      text: 'آیا از حذف این فرم نظرسنجی اطمینان دارید؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed) deleteSurveyForm(sFormId);
    });
  };
  // ============================================
  const shareLinkHandler = (link: string) => {
    if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) {
      navigator
        .share({
          title: 'فرم نظرسنجی',
          text: `ما همیشه در تلاشیم تا خدمات و محصولات خودمون رو بهبود بدیم و برای این کار به نظرات و پیشنهادات شما نیاز داریم. پس لطفاً چند دقیقه از وقت خودتون رو به پر کردن فرم نظرسنجی زیر اختصاص بدین 👇
${link}`,
        })
        .catch((error) => {
          alert('خطا در اشتراک گذاری اطلاعات. لطفا مجددا تلاش نمایید');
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
  };
  return (
    <div className="min-h-screen">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <br />
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          فرم نظرسنجی
        </p>
      </div>
      {surveyAverageData && surveyAverageData.survey_count > 0 ? (
        <div
          className="relative w-fit mx-auto px-10 bg-[#fcf6ff] flex items-center justify-center flex-col gap-3 border-2 border-primary/30 shadow-lg p-2 rounded-xl -mt-12 mb-5"
          data-aos="fade-down"
        >
          <p>میانگین کل امتیاز ها</p>
          <p>
            <b className="text-primary text-2xl">
              {surveyAverageData.percentage}
            </b>{' '}
            <b className="text-primary">درصد</b> در{' '}
            <b className="text-primary text-2xl">
              {surveyAverageData.survey_count}
            </b>{' '}
            نظرسنجی
          </p>
        </div>
      ) : (
        <></>
      )}
      <div className="max-w-[768px] mx-auto p-5 space-y-3 text-justify md:text-right leading-8">
        <div className="flex items-center justify-end">
          <Link to={appointmentRoutes.surveyForms_config}>
            <Button>
              فرم نظرسنجی جدید <PlusIcon />
            </Button>
          </Link>
        </div>
        <CustomerSearch setSearchKey={setSearchKey} />
        {searchKey ? (
          <>
            <p className="text-sm">
              نتایج جست‌وجو برای: <b>{searchKey}</b>
            </p>
            <br />
            {searchedSurveyFormsIsError ? (
              <ErrorComponentFallback
                error={searchedSurveyFormsError}
                refetch={searchedSurveyFormsRefetch}
              />
            ) : searchedSurveyFormsLoading ? (
              <div className="flex flex-col gap-2">
                {new Array(10).fill('').map((_, index) => (
                  <Skeleton key={index} className="w-full h-20" />
                ))}
              </div>
            ) : searchedSurveyForms?.surveys &&
              searchedSurveyForms.surveys.length > 0 ? (
              <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                {searchedSurveyForms.surveys.map((sForm, index) => (
                  <SurveyFormListItem
                    key={index}
                    data={sForm}
                    deleteSurveyFormHandler={deleteSurveyFormHandler}
                    deletePending={deleteLoyaltyCardPending}
                    shareLinkHandler={shareLinkHandler}
                    viewResponsesHandler={setSelectedSurveyForDetail}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center flex items-center justify-center flex-col py-5 gap-2">
                <NotepadTextIcon className="size-24 text-gray-300" />
                <p className="text-gray-500">
                  فرم نظرسنجی همراه با مشخصات مشتری مورد نظر با کلید جست‌وجو شده
                  یافت نشد!
                </p>
              </div>
            )}
          </>
        ) : isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : isLoading ? (
          <div className="flex flex-col gap-2">
            {new Array(10).fill('').map((_, index) => (
              <Skeleton key={index} className="w-full h-20" />
            ))}
          </div>
        ) : data?.surveys && data.surveys.length > 0 ? (
          <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.surveys.map((sForm, index) => (
              <SurveyFormListItem
                key={index}
                data={sForm}
                deleteSurveyFormHandler={deleteSurveyFormHandler}
                deletePending={deleteLoyaltyCardPending}
                shareLinkHandler={shareLinkHandler}
                viewResponsesHandler={setSelectedSurveyForDetail}
              />
            ))}
            <Pagination totalCount={data.total} pageSize={data.per_page} />
          </div>
        ) : (
          <div className="text-center flex items-center justify-center flex-col py-5 gap-2">
            <NotepadTextIcon className="size-24 text-gray-300" />
            <p className="text-gray-500">لیست فرم‌های نظرسنجی خالی میباشد.</p>
          </div>
        )}
      </div>
      <SurveyFormResponsesModal
        selectedSurvey={selectedSurveyForDetail}
        setSelectedSurvey={setSelectedSurveyForDetail}
      />
    </div>
  );
};

export default SurveyForms;
