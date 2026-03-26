import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetAppointmentById } from '@appointment/services/Appointments';
import { formatPersianDate } from '@/utils/date-time';

type Props = { selectedAppointmentId?: number; onClose: () => void };
const RepairAppointmentModal = ({
  selectedAppointmentId,
  onClose,
}: Props) => {
  const {
    data: currentAppointmentData,
    isLoading: currentAppointmentDataLoading,
  } = useGetAppointmentById(selectedAppointmentId);

  return (
    <Modal
      isOpen={!!selectedAppointmentId}
      onClose={onClose}
      size="sm"
      title="جزئیات نوبت"
      footer={<Button onClick={onClose}>بستن</Button>}
    >
      {currentAppointmentDataLoading ? (
        <div className="flex flex-col gap-1 p-5">
          <Skeleton className="w-1/2 h-6" />
          <Skeleton className="w-1/3 h-6" />
          <Skeleton className="w-1/2 h-6" />
          <Skeleton className="w-1/5 h-6" />
          <hr className="my-2" />
          <Skeleton className="w-1/3 h-6" />
          <Skeleton className="w-2/3 h-6" />
        </div>
      ) : currentAppointmentData ? (
        <div className="max-h-[60vh] py-3 px-5 overflow-auto flex flex-col gap-1">
          <p>
            تاریخ: <b>{formatPersianDate(currentAppointmentData.date)}</b>
          </p>
          <p>
            ساعت: <b>{currentAppointmentData.time}</b>
          </p>
          <p>
            خدمات: <b>{currentAppointmentData.service}</b>
          </p>
          <p>
            وضعیت:{' '}
            {currentAppointmentData.Done ? (
              <b className="text-green-600">انجام شده</b>
            ) : (
              <b className="text-gray-500">انجام نشده</b>
            )}
          </p>
          {currentAppointmentData.description && (
            <p>
              توضیحات: <b>{currentAppointmentData.description}</b>
            </p>
          )}
          <hr className="my-2" />
          <p>
            نام مشترک: <b>{currentAppointmentData.name}</b>
          </p>
          <p>
            شماره همراه مشترک:{' '}
            <b dir="ltr" className="text-right">
              {currentAppointmentData.phone_number}
            </b>
          </p>
        </div>
      ) : (
        <div className="max-h-[60vh] py-3 px-5 text-center text-gray-500">
          <p>اطلاعات نوبت برای ترمیم انتخاب شده یافت نشد.</p>
        </div>
      )}
    </Modal>
  );
};

export default RepairAppointmentModal;
