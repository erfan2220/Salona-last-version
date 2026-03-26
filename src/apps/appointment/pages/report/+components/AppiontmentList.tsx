import { Alert } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { HoverTooltip } from '@/components/ui/tooltip';
import { appointmentRoutes } from '@appointment/routes';
import {
  useDeleteAppointment,
  useToggleAppointment,
} from '@appointment/services/Appointments';
import type { IAppointment } from '@appointment/utils/types';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Link } from 'react-router-dom';
import {
  CheckCircleIcon,
  PhoneCallIcon,
  SquarePenIcon,
  Trash2Icon,
} from 'lucide-react';
import cardTimeBg from '@appointment/assets/images/card-time-bg.png';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

type Props = {
  loading: boolean;
  items: IAppointment[];
  selectedDate: string;
};

const AppiontmentList = ({ loading, items, selectedDate }: Props) => {
  // ============================================
  // ============= TOGGLE STATUS ================
  // ============================================
  const {
    mutate: toggleAppointment,
    isPending: toggleAppointmentPending,
    variables: toggleAppointmentVariables,
  } = useToggleAppointment();
  // ============================================
  // ================ DELETE ====================
  // ============================================
  const {
    mutate: deleteAppointment,
    isPending: deleteAppointmentPending,
    variables: deletedAppointmentId,
  } = useDeleteAppointment();
  const deleteAppointmentHandler = (appointmentId: string) => {
    Alert.fire({
      text: 'آیا از حذف این نوبت اطمینان دارید؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed) deleteAppointment(appointmentId);
    });
  };

  return (
    <div className="relative flex flex-col gap-5 items-center justify-start p-5 bg-white flex-1 overflow-hidden">
      {loading ? (
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {new Array(4).fill('').map((_, index) => (
            <Skeleton
              key={index}
              className="w-full h-32 rounded-l-[2.2rem] rounded-r-lg"
            />
          ))}
        </div>
      ) : items?.length > 0 ? (
        <>
          <div className="w-full flex items-center justify-between gap-2 border-b pb-2">
            <b>لیست نوبت ها</b> <span>{selectedDate}</span>
          </div>
          <Accordion
            className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6"
            type="single"
            collapsible
          >
            {items.map((apt) => (
              <AccordionItem
                value={`apt${apt.id}`}
                className="w-full flex flex-col bg-primary/15 rounded-l-[2.2rem] rounded-r-lg mt-3"
                data-aos="fade-right"
                data-aos-offset="-500"
              >
                <div className="flex">
                  <div className="flex-1 p-2 space-y-2">
                    <p className="text-xl font-bold text-primary">
                      {apt.service}
                    </p>
                    <p className="break-word text-gray-500">{apt.name}</p>
                    <p className="text-gray-500">{apt.phone_number}</p>
                    {apt.description && (
                      <AccordionTrigger className="text-primary font-bold text-sm [&>svg]:hidden p-0 mt-1">
                        مشاهده جزئیات
                      </AccordionTrigger>
                    )}
                  </div>
                  <div className="flex relative w-44">
                    <div className="flex flex-col justify-center gap-1 py-3 z-[1]">
                      <HoverTooltip label="تماس">
                        <a
                          className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA] size-9 flex items-center justify-center"
                          href={`tel:${apt.phone_number}`}
                        >
                          <PhoneCallIcon className="text-white size-4" />
                        </a>
                      </HoverTooltip>
                      {apt.Done ? (
                        <HoverTooltip
                          // label="انجام شده - تغییر وضعیت"
                          label="انجام شده"
                        >
                          <Button
                            className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA] text-white hover:text-white mr-5"
                            variant="ghost"
                            size="icon"
                            // onClick={() =>
                            //   toggleAppointment({
                            //     id: apt.id || '',
                            //     status: false,
                            //   })
                            // }
                            // isLoading={
                            //   toggleAppointmentPending &&
                            //   toggleAppointmentVariables.id === apt.id
                            // }
                          >
                            <CheckCircleIcon />
                          </Button>
                        </HoverTooltip>
                      ) : (
                        <HoverTooltip label="انجام نشده - تغییر وضعیت">
                          <Button
                            className="rounded-full bg-gray-50 text-primary border-primary mr-5"
                            variant="outline"
                            onClick={() =>
                              toggleAppointment({
                                id: apt.id || '',
                                status: true,
                              })
                            }
                            size="icon"
                            isLoading={
                              toggleAppointmentPending &&
                              toggleAppointmentVariables.id === apt.id
                            }
                          >
                            <CheckCircleIcon />
                          </Button>
                        </HoverTooltip>
                      )}
                      <HoverTooltip label="ویرایش">
                        <Link
                          to={`${appointmentRoutes.appointments_config}/${apt.id}`}
                          className="mr-10"
                        >
                          <Button
                            className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA]"
                            variant="ghost"
                            size="icon"
                          >
                            <SquarePenIcon className="text-white" />
                          </Button>
                        </Link>
                      </HoverTooltip>
                      <HoverTooltip label="حذف">
                        <Button
                          onClick={() => deleteAppointmentHandler(apt.id || '')}
                          className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA] mr-16"
                          variant="ghost"
                          isLoading={
                            deleteAppointmentPending &&
                            deletedAppointmentId === apt.id
                          }
                          size="icon"
                        >
                          <Trash2Icon className="text-white" />
                        </Button>
                      </HoverTooltip>
                    </div>
                    <img
                      src={cardTimeBg}
                      className="absolute -top-[15px] w-full h-[124px]"
                    />
                    <p className="absolute z-[1] top-7 left-6 text-3xl text-white font-bold">
                      {apt.time || 'نامشخص'}
                    </p>
                  </div>
                </div>
                <AccordionContent className="p-5">
                  <p className="text-gray-500 text-justify pt-0">
                    <b className="text-primary">توضیحات: </b>
                    {apt.description}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </>
      ) : (
        <>
          <div className="w-full max-w-[450px] -my-16 md:-my-20">
            <DotLottieReact
              height="100%"
              width="100%"
              src="/lotties/calendar-booking.lottie"
              loop
              autoplay
            />
          </div>
          <p className="text-lg text-gray-400 mt-5">
            نوبت های <b>{selectedDate}</b> خالی میباشند.
          </p>
        </>
      )}
    </div>
  );
};

export default AppiontmentList;
