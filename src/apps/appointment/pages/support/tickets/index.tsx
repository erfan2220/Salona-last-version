import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Button } from '@/components/ui/button';
import { Pagination } from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { appointmentRoutes } from '@appointment/routes';
import { useGetUserTickets } from '@appointment/services/Ticket';
import { formatPersianDate } from '@/utils/date-time';
import {
  InboxIcon,
  LockIcon,
  LockOpenIcon,
  ReceiptTextIcon,
  TicketPlusIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Tickets = () => {
  const { data, isLoading, isError, error, refetch } = useGetUserTickets();
  return (
    <div className="min-h-screen">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          تیکت های من
        </p>
      </div>
      <div className="max-w-[768px] mx-auto p-5 space-y-3 md:text-right leading-8">
        {data?.tickets && data?.tickets?.length > 0 && (
          <>
            <div className="flex items-center justify-end">
              <Link to={appointmentRoutes.support_tickets_new}>
                <Button>
                  ثبت تیکت جدید <TicketPlusIcon />
                </Button>
              </Link>
            </div>
          </>
        )}
        {isError ? (
          <ErrorComponentFallback error={error} refetch={refetch} />
        ) : isLoading ? (
          <div className="flex flex-col gap-2">
            {new Array(5).fill('').map((_, index) => (
              <Skeleton key={index} className="w-full h-40" />
            ))}
          </div>
        ) : data?.tickets && data.tickets.length > 0 ? (
          <>
            {data.tickets.map((ticket, index) => {
              const [date, time] = ticket.created_at
                ? ticket.created_at.split(' ')
                : [];
              return (
                <Link
                  key={index}
                  to={`${appointmentRoutes.support_tickets_id_view.replace(
                    ':id',
                    ticket.id.toString(),
                  )}`}
                  className="w-full flex flex-col text-sm overflow-hidden p-3 bg-primary/10 border border-gray-200 rounded-lg shadow-sm"
                >
                  <p className={`pb-1 ${ticket.is_open ? 'font-bold' : ''}`}>
                    شناسه: <span>{ticket.id}</span>
                  </p>
                  <p className={`pb-1 ${ticket.is_open ? 'font-bold' : ''}`}>
                    عنوان: <span>{ticket.subject}</span>
                  </p>
                  <p className="pt-1">
                    وضعیت:{' '}
                    {ticket.is_open ? (
                      <span className="text-teal-500">
                        <LockOpenIcon className="inline size-4" /> باز
                      </span>
                    ) : (
                      <span className="text-rose-500">
                        <LockIcon className="inline size-4" /> بسته
                      </span>
                    )}
                  </p>
                  <p className="pt-1">
                    ایجاد شده در{' '}
                    <span>
                      {date && time
                        ? `${formatPersianDate(date)} - ${time}`
                        : 'نامشخص'}
                    </span>
                  </p>
                  <div className="flex items-center justify-end gap-2 mt-5">
                    <Button variant="outline" size="sm">
                      مشاهده جزئیات
                      <ReceiptTextIcon />
                    </Button>
                  </div>
                </Link>
              );
            })}
            <Pagination totalCount={data.total} pageSize={data.per_page} />
          </>
        ) : (
          <div className="text-center flex items-center justify-center flex-col py-16 gap-5">
            <InboxIcon className="size-24 text-gray-300" />
            <p className="text-gray-500">
              لیست تیکت‌‌های شما خالی میباشد. جهت ثبت تیکت جدید روی دکمه زیر
              کلیک نمایید.
            </p>
            <Link to={appointmentRoutes.support_tickets_new}>
              <Button>
                ثبت تیکت جدید <TicketPlusIcon />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tickets;
