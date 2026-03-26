import { useMemo } from 'react';
import { Avatar } from '@/components/ui/avatar';
import { PhoneCallIcon } from 'lucide-react';
import textLogo from '@/assets/images/text-logo.png';
import { useGetAppointmentDetail } from '@appointment/services/Appointments';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { PageLoading } from '@/components/PageLoading';
import { useParams } from 'react-router-dom';
import moment from 'jalali-moment';
import spiralBindingImage from '@appointment/assets/images/spiral-binding.png';

const AppointmentDetail = () => {
  const { id } = useParams();
  const { data, isLoading, isError, error, refetch } =
    useGetAppointmentDetail(id);
  const [textDay, day, month] = useMemo(
    () =>
      data
        ? moment(data.date, 'jYYYY-jMM-jDD')
            .locale('fa')
            .format('dddd DD MMMM')
            .split(' ')
        : [],
    [data],
  );
  return (
    <div className="relative min-h-screen flex flex-col">
      <PageLoading show={isLoading} />
      <div className="relative flex flex-col gap-3 items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <Avatar
          name={data?.name}
          src={
            data?.profile_picture
              ? `${import.meta.env.VITE_APP_API_URL}/${data.profile_picture}`
              : ''
          }
          className="border-[6px] border-white size-28 text-xl"
          data-aos="fade-down"
        />
        <p
          className="text-center text-2xl text-gray-900 font-bold"
          data-aos="fade-up"
        >
          {data?.name}
        </p>
      </div>
      <div className="relative bg-white w-full ms-auto min-h-16 rounded-tl-[6rem] before:absolute before:w-1/2 before:h-full before:top-0 before:end-0 before:-z-[1] before:bg-[#F3F3F3]" />
      <div className="relative min-h-80 max-w-3xl mx-auto flex flex-col gap-10 items-center justify-center p-5 overflow-hidden text-center -mt-10">
        {isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : data ? (
          <>
            <div>
              <p className="text-lg mb-3 font-bold" data-aos="fade-down">
                زمان نوبت شما
              </p>
              <div
                className="w-full flex items-center justify-center"
                data-aos="fade-down"
              >
                <div className="w-32 min-h-36 flex flex-col items-center justify-center bg-primary/5 rounded-xl border p-5 gap-1 shadow-[0px_10px_1px_rgba(221,_221,_221,_1),_0_10px_20px_rgba(204,_204,_204,_1)]">
                  <p className="text-lg">{textDay}</p>
                  <p className="text-4xl text-primary">{day}</p>
                  <p className="text-xl">{month}</p>
                </div>
                <img
                  src={spiralBindingImage}
                  className="h-36 w-auto -mb-2 -mx-5"
                />
                <div className="w-32 min-h-36 flex flex-col items-center justify-center bg-primary/5 rounded-xl border p-5 gap-1 shadow-[0px_10px_1px_rgba(221,_221,_221,_1),_0_10px_20px_rgba(204,_204,_204,_1)]">
                  <p className="text-lg">ساعت</p>
                  <p className="text-4xl text-primary">{data.time}</p>
                </div>
              </div>
            </div>
            {data.description && (
              <div
                className="leading-8"
                data-aos="fade-down"
                data-aos-delay="200"
              >
                <p className="text-lg mb-2 font-bold">توضیحات</p>
                <div className="w-full bg-primary/5 border shadow-sm shadow-primary rounded-xl p-3 md:p-5 md:text-lg">
                  <p>{data.description}</p>
                </div>
              </div>
            )}
            <div
              className="flex flex-col items-center justify-center text-center gap-2"
              data-aos="fade-down"
              data-aos-delay="300"
              data-aos-offset="-500"
            >
              <b className="text-lg">ارتباط با ما</b>
              <a
                className="w-32 flex flex-col items-center justify-center rounded-xl p-5 gap-3 bg-primary/5 border shadow-sm shadow-primary"
                href={`tel:${data.phone_number}`}
              >
                <PhoneCallIcon className="text-primary size-7" />
                <p className="text-lg">تماس</p>
              </a>
            </div>
            <div className="w-full bg-primary/5 border shadow-sm shadow-primary rounded-xl p-3 md:p-5 md:text-lg">
              ارائه انواع خدمات به صورت تخصصی
              {data.service ? ` در لاین ${data.service}` : ''}
            </div>
          </>
        ) : (
          <></>
        )}
      </div>
      <div className="w-full flex flex-col items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat rounded-t-[4rem] lg:rounded-t-[8rem] px-3 pb-6 pt-8 gap-3">
        <img src={textLogo} className="w-1/3 max-w-52" />
        <p>راه حلی نوین در صنعت زیبایی</p>
      </div>
    </div>
  );
};

export default AppointmentDetail;
