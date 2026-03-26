import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import playlistsVector from '@appointment/assets/images/playlists.svg';
import { useGetMusicList } from '@appointment/services/Music';
import { MusicIcon } from 'lucide-react';
import gramophoneRecordVector from '@appointment/assets/images/gramophone-record.svg';
import { Link } from 'react-router-dom';
import { appointmentRoutes } from '@appointment/routes';

const PlayLists = () => {
  const { data, isLoading, error, isError, refetch } = useGetMusicList();
  return (
    <div className="min-h-screen">
      <div className="relative flex flex-col gap-5 items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          موزیک
        </p>
      </div>
      <img
        src={playlistsVector}
        className="w-52 lg:w-64 h-auto mx-auto -translate-y-16 -mb-16 min-h-[204px]"
      />
      <div className="max-w-[768px] mx-auto p-5 space-y-3 text-justify md:text-right leading-8">
        {isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-5">
            {new Array(10).fill('').map((_, index) => (
              <Skeleton key={index} className="w-full h-36" />
            ))}
          </div>
        ) : data ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-5">
            {data.map((pl, index) => (
              <Link
                key={index}
                to={appointmentRoutes.musics.replace(':playListName', pl.title)}
                className="flex flex-col items-center justify-center gap-2 bg-primary/10 p-5 rounded-lg text-center shadow-md cursor-pointer"
              >
                <img
                  src={gramophoneRecordVector}
                  alt="..."
                  className="size-[70px]"
                />
                <p className="text-base font-bold">{pl.title}</p>
                <p className="text-xs whitespace-nowrap">
                  تعداد موزیک‌ها: <b>{pl.musics.length}</b>
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center flex items-center justify-center flex-col py-5 gap-2">
            <MusicIcon className="size-24 text-gray-300" />
            <p className="text-gray-500">لیست پلی لیست‌ها خالی میباشد.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayLists;
