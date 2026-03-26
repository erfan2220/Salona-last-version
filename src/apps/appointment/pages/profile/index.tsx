import {
  useDeleteProfilePicture,
  useGetUserInfo,
  useUpdateUser,
  useUploadProfilePicture,
} from '@appointment/services/User';
import { TabletSmartphoneIcon, UserIcon } from 'lucide-react';
// import Services from './+components/services';
import { Skeleton } from '@/components/ui/skeleton';
import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import ImageUploader from '@/components/ImageUploader';
import ImageCropperModal from '@/components/ImageCropperModal';
import { useMultiAccounts } from '@appointment/hooks/useMultipleAccounts';
import Services from './+components/services';

const initialProfileEdit = {
  name: '',
  businesscard_link: '',
  phone_number: '',
};
const Profile = () => {
  const { currectAccount, updateAccount } = useMultiAccounts();
  const [selectedFileForCrop, setSelectedFileForCrop] = useState<
    File | undefined
  >();
  const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();
  // const userInfoLoading = true;
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<{
    name: string;
    businesscard_link: string;
    phone_number: string;
  }>({
    defaultValues: initialProfileEdit,
  });

  const {
    mutate: uploadProfilePicture,
    isPending: uploadProfilePicturePending,
  } = useUploadProfilePicture();
  const uploadProfilePictureHandler = (file: File) => {
    uploadProfilePicture(file, {
      onSuccess: (response) => {
        if (response.status >= 200 && response.status < 300) {
          setSelectedFileForCrop(undefined);
        }
      },
    });
  };
  const {
    mutate: deleteProfilePicture,
    isPending: deleteProfilePicturePending,
  } = useDeleteProfilePicture();
  const { mutate: updateUser, isPending: updateUserLoading } = useUpdateUser();
  const useUpdateUserHandler = handleSubmit((data) => {
    updateUser(data, {
      onSuccess: (response) => {
        if (response.status >= 200 && response.status < 300) {
          reset(data, { keepDirty: false });
        }
      },
    });
  });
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
        },
      );
      // On update the user info -> the stored account data must be updated
      if (
        currectAccount?.name !== userInfo.current_user.name ||
        currectAccount?.profile_picture !==
          userInfo.current_user.profile_picture
      ) {
        updateAccount(userInfo.current_user);
      }
    }
  }, [userInfo]);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          پروفایل
        </p>
      </div>
      <div className="relative bg-white w-full ms-auto min-h-16 rounded-tl-[6rem] before:absolute before:w-1/2 before:h-full before:top-0 before:end-0 before:-z-[1] before:bg-[#F3F3F3]" />
      <div
        className="relatabive flex items-center justify-center -mt-32"
        data-aos="fade-down"
      >
        <ImageUploader
          image={
            userInfo?.current_user?.profile_picture
              ? `${import.meta.env.VITE_APP_API_URL}/${
                  userInfo.current_user.profile_picture
                }`
              : ''
          }
          isLoading={
            userInfoLoading ||
            uploadProfilePicturePending ||
            deleteProfilePicturePending
          }
          onChange={setSelectedFileForCrop}
          onDelete={deleteProfilePicture}
          // maxSizeInMB={4}
        />
        {selectedFileForCrop && (
          <ImageCropperModal
            selectedFileForCrop={selectedFileForCrop}
            setSelectedFileForCrop={setSelectedFileForCrop}
            onSubmit={uploadProfilePictureHandler}
            isLoading={uploadProfilePicturePending}
          />
        )}
      </div>
      <div className="w-full relative grid grid-cols-2 gap-x-4 lg:gap-x-6 gap-y-6 items-center justify-center p-3 pt-10 overflow-hidden max-w-[768px] mx-auto">
        <div className="flex flex-col gap-2" data-aos="fade-left">
          <div className="flex items-center text-sm gap-1 text-gray-700 -mb-0.5">
            <UserIcon className="size-5" />
            <b>نام و نام خانوداگی</b>
          </div>
          {userInfoLoading ? (
            <Skeleton className="h-10 rounded-full" />
          ) : (
            <Input
              {...register('name', {
                required: true,
                maxLength: {
                  value: 30,
                  message: 'حداکثر تعداد کاراکتر مجاز 30 حرف میباشد',
                },
              })}
              error={errors.name}
            />
          )}
        </div>
        <div className="flex flex-col gap-2" data-aos="fade-right">
          <div className="flex items-center text-sm gap-1 text-gray-700 -mb-0.5">
            <TabletSmartphoneIcon className="size-5" />
            <b>موبایل</b>
          </div>
          {userInfoLoading ? (
            <Skeleton className="h-10 rounded-full" />
          ) : (
            <div
              className="min-h-10 bg-primary/15 text-gray-500 py-2 px-5  rounded-full text-right"
              dir="ltr"
            >
              {userInfo?.current_user?.phone_number}
            </div>
          )}
        </div>
        <Services />
      </div>
      {isDirty && (
        <div className="w-full fixed bottom-0 right-0 flex items-center justify-center p-3 z-10">
          <div className="max-w-3xl flex items-center justify-end gap-5 w-full bg-white p-3 rounded-md shadow-md border-t">
            <Button
              variant="outline"
              className="font-bold"
              onClick={() => {
                reset(
                  {
                    name: userInfo?.current_user?.name || '',
                    phone_number: userInfo?.current_user?.phone_number || '',
                    businesscard_link:
                      userInfo?.current_user?.businesscard_link || '',
                  },
                  {
                    keepDirty: false,
                  },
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
