import { useGetUserInfo } from '@appointment/services/User';
import { PageLoading } from '@/components/PageLoading';
import modulesVector from '@appointment/assets/images/modules.svg';
import repairVector from '@appointment/assets/images/repair-vector.svg';
import loyaltyVector from '@appointment/assets/images/loyalty.svg';
import surveyVector from '@appointment/assets/images/survey.svg';
import incomeVector from '@appointment/assets/images/income.svg';
import { AbilityActionEnum } from '@appointment/utils/enums';
import { CheckCircleIcon, GiftIcon, XCircleIcon } from 'lucide-react';

const modulesObject: Record<
  AbilityActionEnum,
  { title: string; image: string }
> = {
  [AbilityActionEnum.REPAIR_REMINDER]: {
    title: 'ماژول ترمیم',
    image: repairVector,
  },
  [AbilityActionEnum.LOYALTY_SERVICE]: {
    title: 'ماژول وفاداری',
    image: loyaltyVector,
  },
  [AbilityActionEnum.SURVEY_SERVICE]: {
    title: 'ماژول نظرسنجی',
    image: surveyVector,
  },
  [AbilityActionEnum.ACCOUNTANT_SERVICE]: {
    title: 'ماژول حسابداری',
    image: incomeVector,
  },
};
const ModulesList = () => {
  const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();

  return (
    <div className="min-h-screen">
      <PageLoading show={userInfoLoading} />
      <div className="relative flex flex-col gap-5 items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          لیست ماژول‌ها
        </p>
      </div>
      <div className="max-w-[768px] mx-auto p-5 space-y-3 text-justify md:text-right leading-8">
        <img
          src={modulesVector}
          className="w-60 lg:w-68 h-auto mx-auto -translate-y-20 -mb-12"
        />
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {userInfo?.user_abilities_list.map((ab) => (
            <div className="relative bg-primary/10 flex items-center gap-5 p-3 shadow-md rounded-lg overflow-hidden">
              <div className="size-24 bg-white rounded-full flex items-center justify-center shadow-sm">
                <img
                  src={modulesObject[ab.ability_action].image}
                  className="size-16"
                />
              </div>
              <div className="flex-1">
                <p className="text-lg font-bold">
                  {modulesObject[ab.ability_action].title}
                </p>
                {ab.remaining_time === 'bonus' ? (
                  <>
                    <p className="mt-2 font-bold text-green-500 text-lg">
                      هدیه
                    </p>
                    <GiftIcon className="absolute -bottom-3 -left-3 size-20 opacity-10 text-green-500" />
                  </>
                ) : ab.remaining_time === 'Expired' ? (
                  <>
                    <p className="mt-2 font-bold text-red-500">غیر فعال</p>
                    <XCircleIcon className="absolute -bottom-3 -left-3 size-20 opacity-10 text-red-500" />
                  </>
                ) : (
                  <>
                    <p className="mt-2">
                      <b className="text-primary text-2xl">
                        {ab.remaining_time}
                      </b>
                      <span> روز باقی مانده</span>
                    </p>
                    <CheckCircleIcon className="absolute -bottom-3 -left-3 size-20 opacity-10 text-primary" />
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModulesList;
