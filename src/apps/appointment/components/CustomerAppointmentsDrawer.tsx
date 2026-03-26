import { useGetCustomerAppointments } from '@/apps/appointment/services/Customer';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Drawer, DrawerContent } from '@/components/ui/drawer';
import { Pagination } from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { formatPersianDate } from '@/utils/date-time';
import { IReservedAppointment } from '../utils/types';

const CustomerAppointmentsDrawer = ({
  selectedCustomerPhoneNumber,
  onClose,
  disabledAptIds,
  onAppointmentSelect,
}: {
  selectedCustomerPhoneNumber?: string;
  onClose: () => void;
  disabledAptIds?: number[];
  onAppointmentSelect?: (apt: IReservedAppointment) => void;
}) => {
  const { data, isLoading, error, isError, refetch } =
    useGetCustomerAppointments(selectedCustomerPhoneNumber);
  return (
    <Drawer
      direction="bottom"
      open={!!selectedCustomerPhoneNumber}
      dismissible={false}
    >
      <DrawerContent
        className="z-50"
        onOverlayClick={onClose}
        aria-describedby={undefined}
      >
        <div className="w-full flex flex-col p-5 max-h-[90dvh] overflow-auto max-w-3xl mx-auto space-y-5">
          <p className="text-center font-bold text-lg">
            لیست نوبت‌های مشتری {selectedCustomerPhoneNumber}
          </p>
          {isError ? (
            <ErrorComponentFallback error={error} refetch={refetch} />
          ) : isLoading ? (
            <div className="flex flex-col gap-2">
              {new Array(10).fill('').map((_, index) => (
                <Skeleton key={index} className="w-full h-20" />
              ))}
            </div>
          ) : data ? (
            <>
              {data.appointments.length > 0 ? (
                data.appointments.map((apt, index) => {
                  const isDisabled = disabledAptIds?.includes(apt.id);
                  return (
                    <div
                      key={index}
                      className={`relative bg-white shadow shadow-primary/50 border border-primary rounded-l-2xl rounded-r-sm w-full flex flex-col py-2 pr-6 ${
                        isDisabled
                          ? 'grayscale cursor-not-allowed opacity-60'
                          : 'cursor-pointer'
                      }`}
                      onClick={() => {
                        if (onAppointmentSelect && !isDisabled)
                          onAppointmentSelect(apt);
                      }}
                    >
                      <div className="absolute -top-2 -right-2 size-6 text-sm rounded-full bg-white text-primary border-2 border-primary flex items-center justify-center me-10">
                        {index + 1}
                      </div>
                      <div className="w-full flex gap-2 items-center justify-center">
                        <div className="flex-1 text-sm text-gray-800">
                          <p>
                            خدمات: <b>{apt.service || 'ثبت نشده'}</b>
                          </p>
                          <p>
                            تاریخ:{' '}
                            <b>
                              {formatPersianDate(apt.jalali_date) || 'نامشخص'}
                            </b>
                          </p>
                          <p>
                            ساعت: <b>{apt.jalali_time || 'نامشخص'}</b>
                          </p>
                          {apt.description && (
                            <p>
                              توضیحات: <b>{apt.description}</b>
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="parallelogram w-1/2 h-8 bg-primary/10 mr-auto z-[1] absolute bottom-2 left-2"></div>
                    </div>
                  );
                })
              ) : (
                <p className="text-base py-5 text-gray-400 text-center">
                  لیست نوبت های این روز خالی میباشد.
                </p>
              )}
              <Pagination totalCount={data.total} pageSize={data.per_page} />
            </>
          ) : (
            <></>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default CustomerAppointmentsDrawer;
