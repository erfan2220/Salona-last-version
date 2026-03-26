import { useId } from 'react';
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { HoverTooltip } from '@/components/ui/tooltip';
import { appointmentRoutes } from '@appointment/routes';
import { IAppointment } from '@appointment/utils/types';
import {
  CheckCircleIcon,
  PhoneCallIcon,
  SquarePenIcon,
  Trash2Icon,
} from 'lucide-react';
import { Link } from 'react-router-dom';

type Props = {
  day: { monthName: string; dayName: string; date: string };
  appointments: IAppointment[];
  onToggleStatus: (inputs: { id: string; status: boolean }) => void;
  toggledItemId?: string;
  togglePending?: boolean;
  onDelete: (id: string) => void;
  deletedItemId?: string;
  deletePending?: boolean;
};

const AppointmentItem = ({
  day,
  appointments,
  onToggleStatus,
  toggledItemId,
  togglePending,
  onDelete,
  deletedItemId,
  deletePending,
}: Props) => {
  const _id = useId();
  return (
    <AccordionItem
      value={_id}
      className="border rounded-xl [&[data-state=open]]:shadow-md"
    >
      <AccordionTrigger className="relative border rounded-xl px-2 overflow-hidden">
        {appointments.length > 0 && (
          <div className="bg-gradient-to-l from-secondary to-[#ffffff00] text-white h-full w-1/3 absolute top-0 start-0 -z-[1]"></div>
        )}
        <div className="relatize z-1 w-full flex items-center justify-between px-2 gap-2">
          <div
            className={`h-full text-lg flex-1 text-start border-e-2 border-dashed border-gray-400 ${
              appointments.length ? 'text-white' : ''
            }`}
          >
            <b>{appointments.length}</b> نوبت
          </div>
          <div className="flex items-center justify-end font-bold gap-2 flex-1">
            <span>{day.dayName}</span>
            <span>/</span>
            <div className="flex items-center gap-1">
              {day.monthName}
              <div className="bg-gradient-to-b from-secondary to-primary size-11 flex items-center justify-center rounded-full text-white text-lg">
                {day.date.split('-')[2]}
              </div>
            </div>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="space-y-1 p-2 ">
        {appointments.length > 0 ? (
          appointments.map((apt) => (
            <div
              key={apt.id}
              className="w-full flex items-center gap-5 justify-between p-2 :not(last):border-b border-gray-300 border-dashed my-1"
            >
              <div className="flex flex-col gap-1">
                <b>{apt.service}</b>
                <p>
                  نام مشترک: <b>{apt.name}</b>
                </p>
                <p>
                  ساعت: <b>{apt.time}</b>
                </p>
                {apt.description && (
                  <p>
                    توضیحات: <b>{apt.description}</b>
                  </p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {apt.Done ? (
                  <HoverTooltip
                    // label="انجام شده - تغییر وضعیت"
                    label="انجام شده"
                  >
                    <Button
                      className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA] text-white hover:text-white"
                      variant="ghost"
                      size="icon"
                      // onClick={() =>
                      //   onToggleStatus({ id: apt.id || '', status: false })
                      // }
                      // isLoading={togglePending && toggledItemId === apt.id}
                    >
                      <CheckCircleIcon />
                    </Button>
                  </HoverTooltip>
                ) : (
                  <HoverTooltip label="انجام نشده - تغییر وضعیت">
                    <Button
                      className="rounded-full bg-gray-50 text-primary border-primary"
                      variant="outline"
                      onClick={() =>
                        onToggleStatus({ id: apt.id || '', status: true })
                      }
                      size="icon"
                      isLoading={togglePending && toggledItemId === apt.id}
                    >
                      <CheckCircleIcon />
                    </Button>
                  </HoverTooltip>
                )}
                <HoverTooltip label="تماس">
                  <a
                    className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA] size-9 flex items-center justify-center"
                    href={`tel:${apt.phone_number}`}
                  >
                    <PhoneCallIcon className="text-white size-4" />
                  </a>
                </HoverTooltip>
                <HoverTooltip label="ویرایش">
                  <Link
                    to={`${appointmentRoutes.appointments_config}/${apt.id}`}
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
                    className="rounded-full bg-[#AF00FA] hover:bg-[#AF00FA]"
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(apt.id || '')}
                    isLoading={deletePending && deletedItemId === apt.id}
                  >
                    <Trash2Icon className="text-white" />
                  </Button>
                </HoverTooltip>
              </div>
            </div>
          ))
        ) : (
          <p className="text-base py-5 text-gray-400 text-center">
            لیست نوبت های این روز خالی میباشد.
          </p>
        )}
      </AccordionContent>
    </AccordionItem>
  );
};

export default AppointmentItem;
