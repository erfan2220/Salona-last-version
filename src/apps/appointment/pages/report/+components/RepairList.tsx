import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import type { IRepair } from '@appointment/utils/types';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import RepairAppointmentModal from './RepairAppointmentModal';
import RepairDiscountModal from './RepairDiscountModal';
import repairVector from '@appointment/assets/images/repair-vector.svg';
import { PhoneCallIcon, SendIcon, ViewIcon } from 'lucide-react';

type Props = {
  loading: boolean;
  items: IRepair[];
  selectedDate: string;
};

const RepairList = ({ loading, items, selectedDate }: Props) => {
  const [selectedAptIdForDetail, setSelectedAptIdForDetail] =
    useState<number>();
  const [selectedRepairForSMS, setSelectedRepairForSMS] = useState<IRepair>();

  return (
    <div className="relative flex flex-col gap-5 items-center justify-start p-5 bg-white flex-1 overflow-hidden">
      {loading ? (
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {new Array(4).fill('').map((_, index) => (
            <Skeleton key={index} className="w-full h-32 rounded-3xl" />
          ))}
        </div>
      ) : items?.length > 0 ? (
        <>
          <div className="w-full flex items-center justify-between gap-2 border-b pb-2">
            <b>لیست ترمیم ها</b> <span>{selectedDate}</span>
          </div>
          <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((repair) => (
              <div className="w-full flex flex-col gap-1 bg-primary/15 border shadow-sm rounded-3xl py-3 px-5">
                <p className="text-xl font-bold text-primary text-center">
                  {repair.service}
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 py-3 text-lg">
                    <p className="break-word text-gray-500">{repair.name}</p>
                    <p className="text-gray-500">{repair.phone_number}</p>
                  </div>
                  <img src={repairVector} className="w-[35%]" />
                </div>
                <div className="w-full grid grid-cols-2 gap-3 mt-3">
                  <Button
                    className="col-span-2"
                    variant="outline"
                    onClick={() => setSelectedRepairForSMS(repair)}
                  >
                    <SendIcon />
                    ارسال SMS تخفیف
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() =>
                      setSelectedAptIdForDetail(repair.appointment_id)
                    }
                  >
                    <ViewIcon />
                    مشاهده نوبت
                  </Button>
                  <a href={`tel:${repair.phone_number}`}>
                    <Button variant="outline">
                      <PhoneCallIcon />
                      تماس با مشتری
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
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
            ترمیم های <b>{selectedDate}</b> خالی میباشند.
          </p>
        </>
      )}
      <RepairDiscountModal
        selectedItem={selectedRepairForSMS}
        onClose={() => setSelectedRepairForSMS(undefined)}
      />
      <RepairAppointmentModal
        selectedAppointmentId={selectedAptIdForDetail}
        onClose={() => setSelectedAptIdForDetail(undefined)}
      />
    </div>
  );
};

export default RepairList;
