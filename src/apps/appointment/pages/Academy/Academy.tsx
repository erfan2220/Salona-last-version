import academyVector from "@appointment/assets/images/academyVector.svg";
import { Link, useLocation, useParams } from "react-router-dom";
import { useGetAcademyMovies } from "@appointment/services/Academy.tsx";
import { ErrorComponentFallback } from "@/components/ErrorComponentFallback.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { VideoIcon } from "lucide-react";
import {useEffect, useMemo, useState} from "react";
import { IAcademyCategory } from "@appointment/utils/types.ts";
import ReactPlayer from "react-player";
import  Icon1  from "@/apps/appointment/assets/images/explore-icons/Academy/1.svg";
import  Icon2 from "@/apps/appointment/assets/images/explore-icons/Academy/2.svg";
import   Icon3 from "@/apps/appointment/assets/images/explore-icons/Academy/3.svg";
import { CirclePlay } from 'lucide-react';
const Academy = () => {
  const { pathname } = useLocation();
  const params = useParams();
  const [isMobile, setIsMobile] = useState(false);
  const { data, isLoading, error, isError, refetch } = useGetAcademyMovies();
  // const [videoReady, setVideoReady] = useState<boolean>(false); // State to track if the video is ready
  const [videoSelected, setVideoSelected] = useState<string>("");
  const [isPlaying, setIsPlaying] = useState<boolean>(true); // State to toggle between play/pause

  const [isFullscreen, setIsFullscreen] = useState(false);

  const videoCategories: IAcademyCategory | string[] | undefined = useMemo(() =>
  {

    if (!params["*"] || !data) {
      return data;
    }

    const keys = params["*"].split("/").filter(Boolean); // Filter out empty strings

    let result = data;

    for (let key of keys) {
      // @ts-ignore
      result = result[key as keyof typeof result];
    }

    return result;
  }, [params, data]);

  // useEffect(() => {
  //   setVideoReady(false)
  // }, [params]);
// const handleVideo =()=>
// {
//   setVideoReady(true);
// }

  const handleVideoChooser = (title:string)=>
  {
    setVideoSelected(title)
  }

  useEffect(() => {
    // Detect if the device is mobile
    const checkMobile = () => {
      if (window.innerWidth <= 768) {
        setIsMobile(true);  // It's a mobile device
      } else {
        setIsMobile(false); // It's a desktop
      }
    };

    // Check on load
    checkMobile();

    // Add event listener to check on resize
    window.addEventListener('resize', checkMobile);

    // Cleanup event listener
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev); // Toggle play/pause state
  };

  const toggleFullscreen = () => {
    // Type the element as a possibly null HTML element (HTMLElement | null)
    const playerContainer = document.getElementById("video-container") as HTMLElement | null;

    if (!playerContainer) return; // Make sure the element exists

    // If fullscreen is enabled, exit fullscreen
    if (isFullscreen) {
      // Using standard exitFullscreen method
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) { // Safari workaround
        (document as any).webkitExitFullscreen();
      } else if ((document as any).mozCancelFullScreen) { // Firefox workaround
        (document as any).mozCancelFullScreen();
      } else if ((document as any).msExitFullscreen) { // IE/Edge workaround
        (document as any).msExitFullscreen();
      }
      setIsFullscreen(false); // Update fullscreen state
    } else {
      // If not in fullscreen, request fullscreen
      if (playerContainer.requestFullscreen) {
        playerContainer.requestFullscreen();
      } else if ((playerContainer as any).webkitRequestFullscreen) { // Chrome, Safari, Opera workaround
        (playerContainer as any).webkitRequestFullscreen();
      } else if ((playerContainer as any).mozRequestFullScreen) { // Firefox workaround
        (playerContainer as any).mozRequestFullScreen();
      } else if ((playerContainer as any).msRequestFullscreen) { // IE/Edge workaround
        (playerContainer as any).msRequestFullscreen();
      }
      setIsFullscreen(true); // Update fullscreen state
    }
  };


  return (
    <div className="min-h-screen">
      {/*check to see  if the page shows video or not */}
      {!Array.isArray(videoCategories) &&
        <>
              <div className="relative flex flex-col gap-5 items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
                <p className="text-center text-2xl font-bold text-gray-700" data-aos="fade-up">
                  آکادمی سالونا
                </p>
              </div>

              <img
              src={academyVector}
            className="w-52 lg:w-[300px] h-auto mx-auto -translate-y-20 -mb-[20px] min-h-64"
             />
        </>
      }


      <div className={!Array.isArray(videoCategories) ? "max-w-[768px] mx-auto p-5 space-y-3  mb-[48px] text-justify md:text-right leading-8":
        "mx-auto h-[calc(100vh-140px)]  p-5 space-y-3  mb-[48px] text-justify md:text-right leading-8"
      }>

        {isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-5">
            {new Array(10).fill("").map((_, index) => (
              <Skeleton key={index} className="w-full h-36" />
            ))}
          </div>
        ) : videoCategories ? (
          !Array.isArray(videoCategories) ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 ">
              {Object.entries(videoCategories).map(([key], index) => (
                <Link
                  key={index}
                  to={`${pathname}/${key}`} // Safeguard if pathname already has '/'
                  className="flex flex-col items-center justify-center gap-2 bg-primary/10 p-5 rounded-lg text-center shadow-md cursor-pointer"
                >
                  <VideoIcon className="size-[40px]" />
                  <p className="text-base font-bold">{key}</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-row gap-2 mt-[120px]">
              <div className="w-[200px] sm:w-[300px]  border-l-2 border-gray-200 pl-[20px] space-y-2 sm:h-[calc(100vh-190px)] overflow-y-hidden">
                {
                  videoCategories.map((video, index) => (
                  <div key={index} className="p-2  flex flex-row relative w-[100%] bg-cover bg-center rounded-[8px] " onClick={()=>handleVideoChooser(video.title)}>
                    {/* Cover image container */}
                    <div className="grid grid-cols-1 space-y-2">
                      <>
                        <h2 className="text-[8px] sm:text-[10px] text-gray-500 opacity-80 text-nowrap p-0 m-0">{video.title}</h2>
                        <div className="relative flex flex-row items-center justify-center">
                          <div className="absolute ">
                            <CirclePlay  color="#3e9392" fill="#000" size={48}/>
                          </div>
                          {video.cover_image ?
                            <img src={`${import.meta.env.VITE_APP_API_URL}/${video.cover_image}`}
                              alt="Video Cover"
                              className={`sm:w-[120px] sm:h-[120px] rounded-[8px] object-cover my-1 `}
                            />: index === 0 ? <img src={Icon1} className="w-full h-full rounded-[8px] object-contain" /> :
                              index === 1 ? <img src={Icon2} className="w-full h-full rounded-[8px] object-contain" /> :
                                <img src={Icon3} className="w-full h-full rounded-[8px] object-contain" />
                          }
                        </div>
                      </>
                    </div>
                  </div>
                ))}
              </div>

              <div className="w-full">
                {videoCategories.map((video, index) => (
                  (video.title === videoSelected || (videoSelected === "" && index === 0) ) && (
                    <div key={index} id="video-container" className="border-2 p-2 relative w-full h-full bg-cover bg-center rounded-[8px] overflow-hidden"   onClick={toggleFullscreen} >

                      <div className="z-50 relative flex flex-col w-full h-full space-y-2">
                        <div className="relative min-h-[80%]  w-full pb-[56.25%]">

                          <ReactPlayer
                            src={`${import.meta.env.VITE_APP_API_URL}/${video.video_path}`}
                            playing={isPlaying} // Autoplay controlled by state
                            loop={true}
                            muted={isMobile} // Mute the video by default on mobile
                            controls={!isMobile} // Show controls on desktop only
                            width="100%" // Make video responsive
                            height="100%" // Ensure video takes up entire container
                            style={{
                              position: "absolute",
                              top: 0,
                              left: 0,
                              width: "100%",
                              height: "100%",
                              borderRadius: "8px",
                              objectFit: "contain",
                            }}
                          />


                          <div className="absolute top-0 left-0 right-0 bottom-0 flex justify-center items-center">
                            <button
                              className="text-white bg-black bg-opacity-50 rounded-full p-4 text-xl sm:hidden"
                              onClick={togglePlayPause} // Toggle play/pause on click
                            >
                              <CirclePlay />
                            </button>
                          </div>
                        </div>
                        {/* Title and Description over the cover image with a blur effect only in the center */}
                        <div className={isMobile? "absolute bottom-[40px] h-fit w-full p-4 text-center  bg-opacity-50 rounded-lg ":
                          "absolute bottom-0 h-fit w-full p-4 text-center bg-black text-white bg-opacity-50 rounded-lg backdrop-blur "}>
                          <div className="space-y-3 text-gray-500 opacity-80">
                            <h3 className="text-sm sm:text-lg font-bold">{video.title}</h3>
                            <p className="sm:block hidden sm:text-sm">{video.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                ))}

              </div>
            </div>
          )
        ) : (
          <div className="text-center flex items-center justify-center flex-col py-5 gap-2">
            <VideoIcon className="size-24 text-gray-300" />
            <p className="text-gray-500">لیست ویدئوها خالی میباشد.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Academy;
