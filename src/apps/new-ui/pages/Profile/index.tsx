import { Skeleton } from "@/components/ui/skeleton";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useGetUserInfo, useUpdateUser } from "../../services/User";
import { useMultiAccounts } from "@/apps/appointment/hooks/useMultipleAccounts";
import icon3 from "../../assets/QnGnN2.svg";
import alertIcon from "../../assets/alert.svg";
import SearchInExplore from "../explore/+components/SearchInExplore";
import QRCodeDisplay from "../../components/Qr-code/QRCodeDisplay";
import { useNavigate } from "react-router-dom";
import { appointmentRoutes } from "@/apps/appointment/routes";
import editIcon from "../../assets/profile/editIcon.svg";
import wallet from "../../assets/profile/wallet.svg";
import visitCard from "../../assets/profile/appointmentCart.svg";
import askFriend from "../../assets/profile/askFriends.svg";
import arrowIcon from "../../assets/profile/Arrow.svg";
import languageIcon from "../../assets/profile/language.svg";
import headset from "../../assets/profile/headset.svg";
import smsIcon from "../../assets/profile/smsSettings.svg";
import ToggleButton from "../../components/AppointmentComponents/ToggleButton";
import exitIcon from "../../assets/profile/exit.svg";
import salonaIcon from "../../assets/profile/aboutSalona.svg";
import EditInformation from "./+components/EditInformation";
import { Alert } from "@/components/ui/alert-dialog";
import photoDefault from "../../assets/profilePhoto.svg";

const initialProfileEdit = {
  name: "",
  businesscard_link: "",
  phone_number: "",
};

const Profile = () => {
  const [searchKey, setSearchKey] = useState("");
  const navigate = useNavigate();
  const [smsReminder, setSmsReminder] = useState(false);
  const [appointmentSMS, setAppointmentSMS] = useState(false);
  const [repairSMS, setRepairSMS] = useState(false);
  const [surveySMS, setSurveySMS] = useState(false);
  const [isEditOpen, setIsOpen] = useState(false);
  const { currectAccount, updateAccount } = useMultiAccounts();
  const { logOutAccount } = useMultiAccounts();
  const [profilePhoto, setProfilePhoto] = useState(photoDefault);
  // const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();
  const { data: userInfo } = useGetUserInfo();

  const {
    handleSubmit,
    formState: { isDirty },
    reset,
  } = useForm<{
    name: string;
    businesscard_link: string;
    phone_number: string;
  }>({
    defaultValues: initialProfileEdit,
  });

  const { mutate: updateUser, isPending: updateUserLoading } = useUpdateUser();

  // آپدیت عکس پروفایل هنگام تغییر userInfo
  useEffect(() => {
    if (userInfo?.current_user) {
      reset(
        {
          name: userInfo.current_user.name,
          phone_number: userInfo.current_user.phone_number,
          businesscard_link: userInfo.current_user.businesscard_link,
        },
        {
          keepDirty: false,
        }
      );

      // آپدیت عکس پروفایل - این بخش مهم است
      if (userInfo.current_user.profile_picture) {
        // ساخت URL کامل برای عکس پروفایل
        const profilePictureUrl = `${import.meta.env.VITE_APP_API_URL}/${
          userInfo.current_user.profile_picture
        }`;
        setProfilePhoto(profilePictureUrl);
      } else {
        // استفاده از عکس دیفالت اگر عکسی وجود ندارد
        setProfilePhoto(photoDefault);
      }

      // آپدیت حساب ذخیره شده
      if (
        currectAccount?.name !== userInfo.current_user.name ||
        currectAccount?.profile_picture !==
          userInfo.current_user.profile_picture
      ) {
        updateAccount(userInfo.current_user);
      }
    } else {
      // اگر userInfo وجود ندارد، از عکس دیفالت استفاده کن
      setProfilePhoto(photoDefault);
    }
  }, [userInfo, reset, currectAccount, updateAccount]);

  const useUpdateUserHandler = handleSubmit((data) => {
    updateUser(data, {
      onSuccess: (response) => {
        if (response.status >= 200 && response.status < 300) {
          reset(data, { keepDirty: false });
          // آپدیت حساب جاری بعد از آپدیت کاربر
          if (userInfo?.current_user) {
            updateAccount({
              ...userInfo.current_user,
              name: data.name,
              phone_number: data.phone_number,
              businesscard_link: data.businesscard_link,
            });
          }
        }
      },
    });
  });

  const logOutHandler = () => {
    Alert.fire({
      text: "آیا از خروج از حساب کاربری خود اطمینان دارید؟",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "بله",
      cancelButtonText: "خیر",
    }).then((result) => {
      if (result.isConfirmed && userInfo?.current_user?.id) {
        logOutAccount(userInfo.current_user.id);
      }
    });
  };

  return (
    <div className="flex flex-col items-center justify-center pb-32 min-h-screen">
      <div className="w-full bg-gradient-to-b from-[#E6B4FF] to-white flex flex-col items-center justify-center">
        {/* ================================ */}
        <div className="w-full max-w-2xl flex flex-col">
          <div className="flex items-center justify-between px-8 sm:px-28 z-[20] py-3 gap-4 lg:gap-3">
            <div className="flex gap-3">
              <img src={alertIcon} alt="alert icon" />
              <img
                src={icon3}
                alt="icon3"
                onClick={() => navigate(`${appointmentRoutes.prizes}`)}
                className="cursor-pointer"
              />
            </div>
            <div className="flex gap-3">
              <QRCodeDisplay url="https://aparat.com/example" />
              <SearchInExplore value={searchKey} onChange={setSearchKey} />
            </div>
          </div>

          <div className="w-full flex items-center gap-4 mt-12 px-4 pb-4">
            <img
                src={profilePhoto}
                alt="profilePhoto"
                className="w-32 h-32 rounded-full object-cover"
                onError={() => {
                  <Skeleton className="h-10 rounded-full" />;
                  // e.currentTarget.src = photoDefault;
                }}
              />
            {/* <div className="rounded-full w-full">
              
            </div> */}
            <div className="flex flex-col w-full gap-4">
              <div className="px-2 text-[#2D0A48] font-semibold text-base">
                <p>{userInfo?.current_user?.name}</p>
                <p>{userInfo?.current_user?.phone_number}</p>
              </div>
              <div
                onClick={() => setIsOpen(true)}
                className="flex items-center justify-center text-center gap-4 w-full border-2 border-[#AA00FF] py-2 cursor-pointer rounded-full"
              >
                <img src={editIcon} alt="editIcon" />
                <p className="text-[#AA00FF] text-sm ">ویرایش اطلاعات</p>
              </div>
            </div>
          </div>
        </div>
        {/* ============================ */}
      </div>

      <div className="w-full max-w-2xl items-center justify-center flex flex-col px-4">
        {/* =====wallet============================= */}
        <div className="w-full border-2 border-[#0000001A] rounded-2xl py-4 mt-8 px-4">
          <div className=" w-full flex items-center gap-2">
            <img src={wallet} alt="wallet icon" />
            <p className="text-base w-[90px] text-[#2D0A48] font-semibold">
              کیف پول
            </p>
            <hr className="border-4 border-[#F7EEFF] w-full" />
          </div>
          <div className="w-full flex items-center justify-between pt-4">
            <div className="w-full border-2 border-[#A780C3] text-[#2D0A48] bg-[#FCF7FF] flex items-center gap-2 text-center justify-center max-w-1/3 rounded-full py-1">
              <p className="text-3xl text-[#AA00FF]">+</p>
              <p className="text-sm font-semibold">افزایش موجودی</p>
            </div>

            <div className="w-full flex justify-end items-center gap-2">
              <p className="text-[#2D0A48]">{`100,000,000`}</p>
              <p className="text-[#76558F] font-bold text-sm">تومان</p>
            </div>
          </div>
        </div>
        {/* =====appointment card=================== */}
        <div 
        onClick={()=>navigate('/card/dashboard')}
        className="w-full flex items-center justify-between border-2 border-[#0000001A] rounded-2xl py-4 mt-4 px-4 shadow-md">
          <div className=" w-full flex items-center gap-2">
            <img src={visitCard} alt="visit card icon" />
            <p className="text-base w-[90px] text-[#2D0A48] font-semibold">
              کارت ویزیت
            </p>
          </div>
          <img src={arrowIcon} alt="arrowIcon" />
        </div>
        {/* ===ask friends=================== */}
        <div className="w-full flex items-center justify-between border-2 border-[#0000001A] rounded-2xl py-4 mt-4 px-4 shadow-md">
          <div className=" w-full flex items-center gap-2">
            <img src={askFriend} alt="ask friends icon" />
            <p className="text-base text-[#2D0A48] font-semibold">
              دعوت از دوستان
            </p>
          </div>
          <img src={arrowIcon} alt="arrowIcon" />
        </div>
        {/* =====language part====================================== */}

        <div className="flex items-center justify-center w-full gap-4">
          <div className="w-full flex items-center justify-between border-2 border-[#0000001A] rounded-2xl py-4 mt-4 px-4 shadow-md">
            <div className=" w-full flex items-center gap-2">
              <img src={languageIcon} alt="languageIcon" />
              <p className="text-base text-[#2D0A48] font-semibold">پارسی</p>
            </div>
            <img src={arrowIcon} alt="arrowIcon" className="rotate-[270deg]" />
          </div>
          <div className="w-full flex items-center justify-between border-2 border-[#0000001A] rounded-2xl py-4 mt-4 px-4 shadow-md">
            <div className=" w-full flex items-center gap-2">
              <img src={headset} alt="headset icon" />
              <p className="text-base text-[#2D0A48] font-semibold">پشتیبانی</p>
            </div>
          </div>
        </div>
        {/* =====sms part====================================== */}

        <div className="w-full border-2 border-[#0000001A] rounded-2xl py-4 mt-8 px-4">
          <div className=" w-full flex items-center gap-2">
            <img src={smsIcon} alt="smsIcon" />
            <p className="text-base w-[200px] text-[#2D0A48] font-semibold">
              تنظیمات پیامک
            </p>
            <hr className="border-4 border-[#F7EEFF] w-full" />
          </div>
          <div className="w-full flex flex-col gap-4 pt-4">
            <ToggleButton
              onclick={() => setSmsReminder(!smsReminder)}
              booleanState={smsReminder}
              label={"پیامک یادآوری"}
            />
            <ToggleButton
              onclick={() => setAppointmentSMS(!appointmentSMS)}
              booleanState={appointmentSMS}
              label={"پیامک ثبت نوبت"}
            />
            <ToggleButton
              onclick={() => setRepairSMS(!repairSMS)}
              booleanState={repairSMS}
              label={"پیامک ترمیم"}
            />
            <ToggleButton
              onclick={() => setSurveySMS(!surveySMS)}
              booleanState={surveySMS}
              label={"پیامک نظرسنجی"}
            />
          </div>
        </div>
        {/* =====buttons====================================== */}
        <div className="flex items-center justify-center w-full gap-4 mt-6">
          <button
            onClick={logOutHandler}
            className="flex items-center justify-center w-full bg-white border-2 border-[#0000001A] shadow-md rounded-xl h-14 gap-2"
          >
            <img src={exitIcon} alt="exitIcon" />
            <p className="text-[#C73A3A] text-base font-semibold">خروج</p>
          </button>
          <button className="flex items-center justify-center w-full bg-white border-2 border-[#0000001A] shadow-md rounded-xl h-14 gap-2">
            <p className="text-[#AA00FF] text-2xl ">+</p>
            <p className="text-[#2D0A48] text-base font-semibold">
              افزودن حساب
            </p>
          </button>
        </div>
        <button
          onClick={() => navigate("/aboutUs")}
          className="flex mt-4 items-center justify-center w-full bg-white border-2 border-[#0000001A] shadow-md rounded-xl h-14 gap-2"
        >
          <img src={salonaIcon} alt="salonaIcon" />
          <p>درباره سالونا</p>
        </button>
      </div>
      {/* ================================= */}

      {isEditOpen && userInfo?.current_user && (
        <EditInformation
          onclick={() => setIsOpen(false)}
          userInfo={{
            name: userInfo.current_user.name,
            phone_number: userInfo.current_user.phone_number,
            profile_picture: userInfo.current_user.profile_picture || undefined,
          }}
        />
      )}

      {/* فرم ویرایش */}

      {isDirty && (
        <div className="w-full fixed bottom-0 right-0 flex items-center justify-center p-3 z-10">
          <div className="max-w-3xl flex items-center justify-end gap-5 w-full bg-white p-3 rounded-md shadow-md border-t">
            <Button
              variant="outline"
              className="font-bold"
              onClick={() => {
                reset(
                  {
                    name: userInfo?.current_user?.name || "",
                    phone_number: userInfo?.current_user?.phone_number || "",
                    businesscard_link:
                      userInfo?.current_user?.businesscard_link || "",
                  },
                  {
                    keepDirty: false,
                  }
                );
              }}
            >
              لغو
            </Button>
            <Button
              onClick={useUpdateUserHandler}
              isLoading={updateUserLoading}
            >
              بروزرسانی پروفایل
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
