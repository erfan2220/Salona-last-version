import profileDefault from "../../../assets/profile/profileDefault.svg";
import editIcon from "../../../assets/profile/editPhoto.svg";
import deleteIcon from "../../../assets/appointment/delete.svg";
import { useState, useRef, useEffect } from "react";
import { cityList } from "@/apps/new-ui/constant/city";
import micIcon from "../../../assets/appointment/microphone.svg";
import searchIcon from "../../../assets/appointment/Search.svg";
import arrowDown from "../../../assets/profile/ArrowDown.svg";
import SimpleDatePicker from "@/apps/new-ui/components/MobilePicker/MobileScrollDatePicker";
import ImageCropperModal from "@/components/ImageCropperModal";
import toast from "react-hot-toast";
import {
  useUpdateUser,
  useUploadProfilePicture,
  useDeleteProfilePicture,
} from "@/apps/new-ui/services/User";
import { AxiosError } from "axios";

//list
const specializations = [
  "ناخن‌کار",
  "مژه کار",
  "آرایشگر",
  "پوست و مو",
  "ماساژتراپیست",
];

interface EditInformationProps {
  onclick: () => void;
  userInfo?: {
    name: string;
    phone_number: string;
    profile_picture?: string;
  };
}

const EditInformation = ({ onclick, userInfo }: EditInformationProps) => {
  const [name, setName] = useState(userInfo?.name || "");
  const [phoneNumber, setPhoneNumber] = useState(userInfo?.phone_number || "");
  const [birthDate, setBirthDate] = useState("");
  const [isCityOn, setIsCityOn] = useState(false);
  const [isSpecializationOn, setIsSpecializationOn] = useState(false);
  const [selectedSpecialization, setSelectedSpecialization] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [searchTermCity, setSearchTermCity] = useState("");
  const [searchTermSpecialization, setSearchTermSpecialization] = useState("");
  const [isChangePhotoOpen, setIsChangePhotoOpen] = useState(false);
  const [selectedFileForCrop, setSelectedFileForCrop] = useState<
    File | undefined
  >();
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(
    userInfo?.profile_picture
      ? `${import.meta.env.VITE_APP_API_URL}/${userInfo.profile_picture}`
      : profileDefault
  );
  const [isHoverPhoto, setIsHoverPhoto] = useState(false);

  const { mutate: updateUser, isPending: isUpdating } = useUpdateUser();
  const { mutate: uploadProfilePicture, isPending: isUploadingProfile } =
    useUploadProfilePicture();
  const { mutate: deleteProfilePicture, isPending: isDeletingProfile } =
    useDeleteProfilePicture();

  useEffect(() => {
    if (userInfo) {
      setName(userInfo.name || "");
      setPhoneNumber(userInfo.phone_number || "");
      setProfilePhoto(
        userInfo.profile_picture
          ? `${import.meta.env.VITE_APP_API_URL}/${userInfo.profile_picture}`
          : profileDefault
      );
    }
  }, [userInfo]);

  const cityDropdownRef = useRef<HTMLDivElement>(null);
  const specializationDropdownRef = useRef<HTMLDivElement>(null);

  const searchCities = cityList.filter((city) =>
    city.city.includes(searchTermCity.trim())
  );
  const citiesToShow = searchTermCity ? searchCities : cityList;

  const searchSpecializations = specializations.filter((spec) =>
    spec.includes(searchTermSpecialization.trim())
  );
  const specializationsToShow = searchTermSpecialization
    ? searchSpecializations
    : specializations;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        cityDropdownRef.current &&
        !cityDropdownRef.current.contains(event.target as Node) &&
        specializationDropdownRef.current &&
        !specializationDropdownRef.current.contains(event.target as Node)
      ) {
        setIsCityOn(false);
        setIsSpecializationOn(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const uploadProfilePictureHandler = async (file: File) => {
    try {
      // بررسی سایز فایل (مثلاً حداکثر 5MB)
      const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
      if (file.size > MAX_FILE_SIZE) {
        toast.error("حجم فایل باید کمتر از ۵ مگابایت باشد");
        return;
      }

      // بررسی نوع فایل
      const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
      if (!allowedTypes.includes(file.type)) {
        toast.error("فقط فایل‌های JPEG و PNG مجاز هستند");
        return;
      }

      uploadProfilePicture(file, {
        onSuccess: (response) => {
          if (response.status >= 200 && response.status < 300) {
            // استفاده از URL از پاسخ سرور
            if (response.data?.profile_picture) {
              const newProfilePicture = `${import.meta.env.VITE_APP_API_URL}/${
                response.data.profile_picture
              }`;
              setProfilePhoto(newProfilePicture);
              toast.success("تصویر پروفایل با موفقیت به روز رسانی شد");
            } else {
              // اگر سرور URL کامل برگرداند
              setProfilePhoto(
                response.data?.profile_picture_url || URL.createObjectURL(file)
              );
              toast.success("تصویر پروفایل با موفقیت به روز رسانی شد");
            }

            setSelectedFileForCrop(undefined);
            setIsCropperOpen(false);
            setIsChangePhotoOpen(false);
          }
        },
        onError: (error) => {
          const axiosError = error as AxiosError<{ message?: string }>;
          console.error("خطا در آپلود تصویر:", axiosError);

          const errorMessage =
            axiosError.response?.data?.message ||
            "خطا در آپلود تصویر. لطفاً مجدداً تلاش کنید";

          toast.error(errorMessage);
        },
      });
    } catch (error) {
      console.error("خطا در آپلود تصویر:", error);
      toast.error("خطا در آپلود تصویر");
    }
  };

  const deleteProfilePictureHandler = () => {
    deleteProfilePicture(undefined, {
      onSuccess: () => {
        setProfilePhoto(profileDefault);
        setIsChangePhotoOpen(false);
        toast.success("تصویر پروفایل با موفقیت حذف گردید");
      },
      onError: (error) => {
        console.error("خطا در حذف تصویر:", error);
        toast.error("خطا در حذف تصویر");
      },
    });
  };

  const handleFileSelect = (file: File) => {
    // بررسی نوع فایل
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("لطفاً یک فایل تصویری انتخاب کنید (JPEG, PNG)");
      return;
    }

    // بررسی سایز فایل
    const MAX_FILE_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_FILE_SIZE) {
      toast.error("حجم فایل باید کمتر از ۵ مگابایت باشد");
      return;
    }

    setSelectedFileForCrop(file);
    setIsCropperOpen(true);
  };

  const openImageUploader = () => {
    const fileInput = document.getElementById("file_selector_input");
    if (fileInput) {
      fileInput.click();
    }
  };

  const handleSave = () => {
    const requestBody = {
      name: name,
      phone_number: phoneNumber,
      businesscard_link: "",
    };

    updateUser(requestBody, {
      onSuccess: () => {
        toast.success("اطلاعات با موفقیت به روز رسانی شد");
        onclick();
      },
      onError: (error) => {
        console.error("خطا در به روز رسانی اطلاعات:", error);
        toast.error("خطا در به روز رسانی اطلاعات");
      },
    });
  };

  return (
    <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
      <div className="relative bg-white w-full max-w-lg max-h-[600px] rounded-2xl px-4 pb-8 overflow-y-auto flex flex-col justify-center items-center">
        <div
          onClick={() => onclick()}
          className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2"
        >
          X
        </div>
        <div className="flex flex-col items-center justify-center mt-24">
          <p className="text-base text-[#76558F] font-semibold">
            ویرایش اطلاعات
          </p>
        </div>

        {/* profile photo  */}
        <div
          onClick={() => setIsChangePhotoOpen(true)}
          onMouseEnter={() => setIsHoverPhoto(true)}
          onMouseLeave={() => setIsHoverPhoto(false)}
          className="relative w-36 h-36 bg-gray-200 rounded-full flex items-center justify-center mt-4 mb-8 cursor-pointer"
        >
          <img
            src={profilePhoto}
            alt="profile"
            className="w-full h-full rounded-full object-cover"
          />

          {isHoverPhoto && (
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center">
              <img src={editIcon} alt="editIcon" className="w-8 h-8" />
            </div>
          )}
        </div>

        {/* name  */}
        <div className="relative w-full border-2 border-[#76558F] mt-8 py-2 text-[#2D0A48] rounded-full h-10 flex items-center px-4">
          {name && (
            <>
              <p className="absolute bg-white text-sm px-2 -top-3 right-4 text-[#2D0A48]">
                نام و نام خانوادگی
              </p>
            </>
          )}
          <input
            type="text"
            placeholder="نام و نام خانوادگی"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-full focus:ring-0 outline-none bg-transparent"
          />
        </div>

        {/* phone number  */}
        <div className="relative w-full border-2 border-[#76558F] mt-8 py-2 text-[#2D0A48] rounded-full h-10 flex items-center px-4">
          {phoneNumber && (
            <>
              <p className="absolute bg-white text-sm px-2 -top-3 right-4 text-[#2D0A48]">
                شماره موبایل
              </p>
            </>
          )}

          <input
            type="text"
            placeholder="شماره موبایل"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="w-full h-full focus:ring-0 text-[#2D0A48] outline-none bg-transparent"
          />
        </div>

        {/* birthdate  */}
        <div className="w-full mx-auto mt-8">
          <SimpleDatePicker
            value={birthDate}
            onChange={(newDate) => setBirthDate(newDate)}
          />
        </div>

        {/* specialization  */}
        <div
          className="relative w-full h-10 mt-8"
          ref={specializationDropdownRef}
        >
          <div
            className={`w-full h-10 border-2 ${
              isSpecializationOn ? "border-[#76558F]" : "border-[#999999]"
            } rounded-full flex items-center px-4 cursor-pointer`}
            onClick={() => {
              setIsSpecializationOn(!isSpecializationOn);
              setIsCityOn(false);
            }}
          >
            {selectedSpecialization ? (
              <>
                <p className="absolute bg-white text-sm px-2 -top-3 right-4 text-[#2D0A48]">
                  تخصص
                </p>
                <p className="w-full text-right text-[#2D0A48]">
                  {selectedSpecialization}
                </p>
              </>
            ) : (
              <p className="w-full text-[#666666]">تخصص</p>
            )}
          </div>
          <img
            src={arrowDown}
            alt="arrowDown"
            className="absolute left-3 top-3"
          />

          {isSpecializationOn && (
            <div className="absolute w-full top-full right-0 left-0 bg-white rounded-2xl shadow-md p-4 border-1 mt-2 max-h-60 overflow-y-auto z-10">
              <div className="flex flex-col">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-full relative">
                    <img
                      src={micIcon}
                      alt="micIcon"
                      className="absolute left-2 top-2 w-5"
                    />
                    <input
                      type="text"
                      value={searchTermSpecialization}
                      onChange={(e) =>
                        setSearchTermSpecialization(e.target.value)
                      }
                      className="w-full bg-[#7878801F] rounded-full px-8 text-sm py-2 h-10"
                      placeholder="جستجو"
                    />
                    <img
                      src={searchIcon}
                      alt="searchIcon"
                      className="absolute right-2 top-2 w-5"
                    />
                  </div>

                  <div className="w-full flex items-center justify-center gap-2 border-2 border-[#AA00FF] rounded-full h-10 cursor-pointer">
                    <p className="text-[#AA00FF] font-bold text-3xl">+</p>
                    <p className="text-[#000000E5] text-[14px] font-semibold">
                      تخصص
                    </p>
                  </div>
                </div>

                {specializationsToShow.map((spec, index) => (
                  <div
                    key={index}
                    className="py-2 px-4 border-b border-[#bebebe] hover:bg-[#F7EEFF] cursor-pointer hover:rounded-2xl"
                    onClick={() => {
                      setSelectedSpecialization(spec);
                      setIsSpecializationOn(false);
                      setSearchTermSpecialization("");
                    }}
                  >
                    {spec}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* city  */}
        <div className="relative w-full h-10 mt-8" ref={cityDropdownRef}>
          <div
            className={`w-full h-10 border-2 ${
              isCityOn ? "border-[#76558F]" : "border-[#999999]"
            } rounded-full flex items-center px-4 cursor-pointer`}
            onClick={() => {
              setIsCityOn(!isCityOn);
              setIsSpecializationOn(false);
            }}
          >
            {selectedCity ? (
              <>
                <p className="absolute bg-white text-sm px-2 -top-3 right-4 text-[#2D0A48]">
                  شهر
                </p>
                <p className="w-full text-right text-[#2D0A48]">
                  {selectedCity}
                </p>
              </>
            ) : (
              <p className="w-full text-[#666666]">شهر</p>
            )}
          </div>
          <img
            src={arrowDown}
            alt="arrowDown"
            className="absolute left-3 top-3"
          />

          {isCityOn && (
            <div className="absolute w-full top-full right-0 left-0 bg-white rounded-2xl shadow-md p-4 border-1 mt-2 max-h-60 overflow-y-auto z-10">
              <div className="w-full relative mb-3">
                <img
                  src={micIcon}
                  alt="micIcon"
                  className="absolute left-2 top-2 w-5"
                />
                <input
                  type="text"
                  value={searchTermCity}
                  onChange={(e) => setSearchTermCity(e.target.value)}
                  className="w-full bg-[#7878801F] rounded-full px-8 text-sm py-2 h-10"
                  placeholder="نام شهر خود را وارد نمایید"
                />
                <img
                  src={searchIcon}
                  alt="searchIcon"
                  className="absolute right-2 top-2 w-5"
                />
              </div>
              {citiesToShow.map((city) => (
                <div
                  key={city.id}
                  className="py-2 px-4 border-b border-[#bebebe] hover:bg-[#F7EEFF] cursor-pointer"
                  onClick={() => {
                    setSelectedCity(city.city);
                    setIsCityOn(false);
                    setSearchTermCity("");
                  }}
                >
                  {city.city}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* buttons  */}
        <div className="flex items-center justify-center w-full gap-4 mt-8">
          <button
            onClick={() => onclick()}
            className="w-full border-2 border-[#C73A3A] text-center text-[#C73A3A] bg-white h-10 rounded-full"
          >
            انصراف
          </button>
          <button
            onClick={handleSave}
            disabled={isUpdating}
            className="w-full border-2 border-[#76558F] bg-[#76558F] text-white h-10 rounded-full disabled:opacity-50"
          >
            {isUpdating ? "در حال ذخیره..." : "ذخیره"}
          </button>
        </div>

        {isChangePhotoOpen && (
          <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
            <div className="relative bg-white w-full max-w-lg max-h-[600px] rounded-2xl px-4 pb-8 overflow-y-auto flex flex-col justify-center items-center">
              <div
                onClick={() => setIsChangePhotoOpen(false)}
                className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2"
              >
                X
              </div>
              <div className="flex flex-col items-center justify-center mt-8">
                <p className="text-base text-[#76558F] font-semibold">
                  مدیریت تصویر کاربری
                </p>
              </div>

              {/* تصویر پروفایل */}
              <div
                onClick={openImageUploader}
                className="relative w-36 h-36 bg-gray-200 rounded-full flex items-center justify-center mt-4 mb-8 cursor-pointer"
              >
                <img
                  src={profilePhoto}
                  alt="profile"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              {/* دکمه‌های مدیریت عکس */}
              <div className="w-full flex items-center justify-center gap-4">
                <button
                  onClick={deleteProfilePictureHandler}
                  disabled={
                    isDeletingProfile || profilePhoto === profileDefault
                  }
                  className="w-full flex items-center h-12 justify-center gap-2 bg-[#C73A3A0D] rounded-full border-2 border-[#C73A3ACC] disabled:opacity-50"
                >
                  <img src={deleteIcon} alt="deleteIcon" />
                  <p>{isDeletingProfile ? "در حال حذف..." : "حذف"}</p>
                </button>

                {/* دکمه تغییر تصویر */}
                {/* دکمه تغییر تصویر */}
                <button
                  onClick={openImageUploader}
                  disabled={isUploadingProfile}
                  className="w-full flex items-center h-12 justify-center gap-2 bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] rounded-full disabled:opacity-50"
                >
                  <img src={editIcon} alt="editIcon" className="w-5 h-5" />
                  <p className="text-white font-semibold">
                    {isUploadingProfile ? "در حال آپلود..." : "تغییر تصویر"}
                  </p>
                </button>

                {/* فیلد مخفی برای آپلود عکس */}
                <input
                  type="file"
                  accept=".png, .jpg, .jpeg"
                  id="file_selector_input"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      const file = e.target.files[0];
                      handleFileSelect(file);
                    }
                  }}
                />
              </div>

              <button
                onClick={() => setIsChangePhotoOpen(false)}
                className="w-full border-2 border-[#A780C3] text-[#A780C3] rounded-full font-semibold h-12 mt-4"
              >
                بستن
              </button>
            </div>
          </div>
        )}

        {/* مودال کراپ عکس */}
        {isCropperOpen && selectedFileForCrop && (
          <ImageCropperModal
            selectedFileForCrop={selectedFileForCrop}
            setSelectedFileForCrop={setSelectedFileForCrop}
            onSubmit={uploadProfilePictureHandler}
            isLoading={isUploadingProfile}
          />
        )}
      </div>
    </div>
  );
};

export default EditInformation;
