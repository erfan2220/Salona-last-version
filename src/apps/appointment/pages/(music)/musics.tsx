import { useEffect, useRef, useState } from 'react';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import listeningToMusicVector from '@appointment/assets/images/listening-to-music.svg';
import { useGetMusicList } from '@appointment/services/Music';
import { MusicIcon, PlayIcon } from 'lucide-react';
import { IPlayList } from '@appointment/utils/types';
import { ScaleLoader } from 'react-spinners';
import Marquee from 'react-fast-marquee';
import H5AudioPlayer from 'react-h5-audio-player';
import AudioPlayer, { RHAP_UI } from 'react-h5-audio-player';
import { Navigate, useParams } from 'react-router-dom';
import { appointmentRoutes } from '@appointment/routes';

const Musics = () => {
  const { playListName } = useParams();
  const { data, isLoading, error, isError, refetch } = useGetMusicList();
  const watchingPlayList = data?.find((pl) => pl.title === playListName);

  const [playingPlayList, setPlayingPlayList] = useState<IPlayList | null>(
    null,
  );
  const [currentMusicIndex, setCurrentMusicIndex] = useState<number | null>(
    null,
  );
  const audioRefs = useRef<(H5AudioPlayer | null)[]>([]);
  const playNextAudio = (currentIndex: number) => {
    if (playingPlayList) {
      if (currentIndex + 1 < playingPlayList.musics.length) {
        setCurrentMusicIndex(currentIndex + 1);
        setTimeout(() => {
          audioRefs.current[currentIndex + 1]?.playAudioPromise();
        }, 0);
      } else {
        setCurrentMusicIndex(null);
      }
    }
  };
  useEffect(() => {
    if (watchingPlayList?.musics) {
      audioRefs.current = audioRefs.current.slice(
        0,
        watchingPlayList.musics.length,
      );
    }
  }, [watchingPlayList?.musics]);

  if (!watchingPlayList) return <Navigate to={appointmentRoutes.playLists} />;

  return (
    <div className="min-h-screen">
      <div className="relative flex flex-col gap-5 items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          موزیک‌های {playListName}
        </p>
      </div>
      <img
        src={listeningToMusicVector}
        className="w-52 lg:w-64 h-auto mx-auto -translate-y-16 -mb-16 min-h-[204px]"
      />
      <div className="max-w-[768px] mx-auto p-5 space-y-3 text-justify md:text-right leading-8">
        {isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-5 place-items-center">
            {new Array(10).fill('').map((_, index) => (
              <Skeleton key={index} className="w-full h-28" />
            ))}
          </div>
        ) : data ? (
          <div className="flex flex-col mt-3">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-5 place-items-center"
              dir="ltr"
            >
              {watchingPlayList.musics.map((music, index) => {
                const last = music.addrress
                  .replace('.mp3', '')
                  .split('/')
                  .at(-1);
                const musicName = last
                  ? last.replace(/_/g, ' ')
                  : music.addrress;
                return (
                  <div
                    key={index}
                    className="w-full relative p-1 bg-primary/10 flex flex-col items-center justify-center shadow-sm rounded-lg"
                  >
                    <div className="w-full flex items-center gap-2 p-3 pb-1 text-start">
                      {playingPlayList?.id === watchingPlayList.id &&
                      currentMusicIndex === index ? (
                        <div className="size-8 flex items-center justify-center">
                          <ScaleLoader
                            width={2}
                            height={20}
                            color="hsl(var(--primary))"
                          />
                        </div>
                      ) : (
                        <div className="size-8 text-base rounded-full bg-white text-primary font-bold border-2 border-primary flex items-center justify-center">
                          {index + 1}
                        </div>
                      )}
                      {musicName && musicName.length > 30 ? (
                        <Marquee className="flex-1">
                          <span className="mx-2">{musicName}</span>
                        </Marquee>
                      ) : (
                        <p className="flex-1">{musicName}</p>
                      )}
                    </div>
                    <div className="w-full">
                      <AudioPlayer
                        ref={(el) => (audioRefs.current[index] = el)}
                        src={`${import.meta.env.VITE_APP_API_URL}/${
                          music.addrress
                        }`}
                        preload="none"
                        customControlsSection={[
                          RHAP_UI.MAIN_CONTROLS,
                          // RHAP_UI.VOLUME_CONTROLS,
                        ]}
                        showJumpControls={false}
                        onAbort={() => {
                          setCurrentMusicIndex(null);
                        }}
                        onError={() => {
                          setCurrentMusicIndex(null);
                        }}
                        // onPause={() => {
                        //   setIsPlaying(false);
                        // }}
                        onPlay={() => {
                          if (playingPlayList?.id !== watchingPlayList.id) {
                            setPlayingPlayList(watchingPlayList);
                          }
                          if (
                            currentMusicIndex !== null &&
                            currentMusicIndex !== index
                          ) {
                            // stop previous playing music
                            audioRefs.current[
                              currentMusicIndex
                            ]?.audio.current?.pause();
                          }
                          // setIsPlaying(true);
                          setCurrentMusicIndex(index);
                        }}
                        onEnded={() => playNextAudio(index)}
                        customIcons={{
                          play: (
                            <div className="bg-primary rounded-full size-10 flex items-center justify-center">
                              <PlayIcon
                                color="white"
                                fill="white"
                                className="size-6 -mr-0.5"
                              />
                            </div>
                          ),
                        }}
                        layout="horizontal-reverse"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-center flex items-center justify-center flex-col py-5 gap-2">
            <MusicIcon className="size-24 text-gray-300" />
            <p className="text-gray-500">لیست موزیک‌ها خالی میباشد.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Musics;
