import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  CheckIcon,
  ChevronDownIcon,
  DicesIcon,
  PlusIcon,
  Trash2Icon,
  XIcon,
} from 'lucide-react';
import { HoverTooltip } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/alert-dialog';
import { useGetUserInfo } from '@appointment/services/User';
import {
  useAddUserService,
  useDeleteUserService,
} from '@appointment/services/Service';
import { cn } from '@/utils/cn';
import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useState } from 'react';

const intialUserServiceForm = { newServiceTitle: '' };
const Services = () => {
  const [isAddingMode, setIsAddingMode] = useState(false);
  const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    clearErrors,
  } = useForm<{
    newServiceTitle: string;
  }>({ defaultValues: intialUserServiceForm });
  const { mutate: addUserService, isPending: addUserServicePending } =
    useAddUserService();
  const { mutate: deleteUserService } = useDeleteUserService();
  const addUserServiceHandler = handleSubmit((data) => {
    addUserService(
      { service: data.newServiceTitle },
      {
        onSuccess: (response) => {
          if (response.status >= 200 && response.status < 300)
            reset(intialUserServiceForm);
        },
      },
    );
  });
  const deleteServiceHandler = (service: string) => {
    Alert.fire({
      text: `آیا از حذف ${service} اطمینان دارید؟`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed) deleteUserService({ service });
    });
  };

  return (
    <Accordion
      type="single"
      collapsible 
      className='col-span-2'
      data-aos="fade-up"
    >
      <AccordionItem value="services" className="border-b-0 py-0 text-start">
        <AccordionTrigger className="py-0 [&>svg]:hidden w-60">
          <div className="flex flex-col gap-2 w-full">
            <div className="flex items-center text-sm gap-1 text-gray-700 -mb-1">
              <DicesIcon className="size-5" />
              <b>خدمات</b>
            </div>
            {userInfoLoading ? (
              <Skeleton className="h-10 rounded-full" />
            ) : (
              <div className="flex items-center justify-between bg-primary/15 text-gray-800 py-2 px-5 rounded-full">
                مشاهده
                <ChevronDownIcon className="size-6 shrink-0 text-muted-foreground transition-transform duration-200" />
              </div>
            )}
          </div>
        </AccordionTrigger>
        <AccordionContent className="w-full rounded-lg mt-1 px-2 pt-5 pb-20 flex flex-col items-center justify-center bg-primary/15">
          <button
            className={cn(
              'flex gap-2 items-center justify-start text-base',
              'p-2 bg-white rounded-full w-fit hover:-translate-y-1',
              'transition-all cursor-pointer',
              isAddingMode ? 'flex-row h-14' : 'flex-col h-32 active:scale-95',
            )}
            onClick={() => {
              if (addUserServicePending || isAddingMode) return;
              if (!isAddingMode) setIsAddingMode(true);
            }}
          >
            {isAddingMode && (
              <Input
                placeholder="نام خدمات جدید"
                {...register('newServiceTitle', {
                  required: true,
                  maxLength: {
                    value: 30,
                    message: 'حداکثر تعداد کاراکتر مجاز 30 حرف میباشد',
                  },
                })}
                error={errors.newServiceTitle}
                className="[&+p]:hidden"
              />
            )}
            <HoverTooltip label="افزودن">
              {isAddingMode ? (
                <div
                  className="size-8 text-white bg-gradient-to-t from-secondary to-primary rounded-full flex items-center justify-center"
                  onClick={() => {
                    if (addUserServicePending) return;
                    addUserServiceHandler();
                  }}
                >
                  <CheckIcon />
                </div>
              ) : (
                <div className="size-14 text-white bg-gradient-to-t from-secondary to-primary rounded-full flex items-center justify-center">
                  <PlusIcon />
                </div>
              )}
            </HoverTooltip>
            {isAddingMode ? (
              <HoverTooltip label="لغو">
                <Button
                  className="rounded-full bg-red-50"
                  size="icon"
                  variant="ghost"
                  onClick={() => {
                    setIsAddingMode(false);
                    reset({ newServiceTitle: '' });
                    clearErrors('newServiceTitle');
                  }}
                >
                  <XIcon className="text-red-600" />
                </Button>
              </HoverTooltip>
            ) : (
              <p>افزودن</p>
            )}
          </button>
          {errors.newServiceTitle && (
            <p className="mt-2 text-center text-red-500 bg-red-50 p-1 rounded-lg text-sm">
              {errors?.newServiceTitle?.type === 'required'
                ? 'پر کردن این فیلد الزامی میباشد'
                : errors?.newServiceTitle?.message
                ? errors?.newServiceTitle?.message?.toString()
                : 'لطفا مقادیر معتبر وارد نمایید'}
            </p>
          )}
          <div className="flex flex-col gap-2 w-4/5 mt-5 min-h-[30vh]">
            {userInfo?.current_user?.services &&
            userInfo.current_user.services.length > 0 ? (
              userInfo.current_user.services.map((service, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-2 bg-white w-full max-w-96 mx-auto py-2 px-3 rounded-xl"
                >
                  {service}
                  <HoverTooltip label="حذف">
                    <Button
                      onClick={() => deleteServiceHandler(service)}
                      className="size-10 rounded-full bg-red-50"
                      variant="ghost"
                    >
                      <Trash2Icon className="text-red-600" />
                    </Button>
                  </HoverTooltip>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-600">
                لیست خدمات شما خالی میباشد.
              </p>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default Services;
