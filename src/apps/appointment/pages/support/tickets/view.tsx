import { Fragment } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useParams } from 'react-router-dom';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { appointmentRoutes } from '@appointment/routes';
import { useGetTicketById, useReplyTicket } from '@appointment/services/Ticket';
import { PageLoading } from '@/components/PageLoading';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { formatPersianDate } from '@/utils/date-time';
import { Avatar } from '@/components/ui/avatar';
import logo from '@/assets/images/logo.png';
import { LockIcon, LockOpenIcon } from 'lucide-react';

const initialReply = { content: '' };

const ViewTicket = () => {
  const { id = '' } = useParams();
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: initialReply,
  });
  // ============================================
  // ================= READ =====================
  // ============================================
  const {
    data: currentTicketData,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetTicketById(id);
  // ============================================
  // ============= REPLY TICKET =================
  // ============================================
  const { mutate: replyTicket, isPending } = useReplyTicket();
  const replyTicketHandler = handleSubmit((data) =>
    replyTicket(
      {
        ticket_id: id,
        content: data.content,
      },
      {
        onSuccess: (response) => {
          if (response.status >= 200 && response.status < 300) {
            reset(initialReply);
          }
        },
      },
    ),
  );
  // ============================================
  const [date, time] = currentTicketData?.created_at
    ? currentTicketData.created_at.split(' ')
    : [];

  return (
    <div className="w-full min-h-screen max-w-3xl mx-auto flex flex-col p-5 md:p-10 pt-24">
      <PageLoading show={Boolean(id) && isLoading} />
      {isError ? (
        <ErrorComponentFallback error={error} refetch={refetch} />
      ) : currentTicketData ? (
        <>
          <div className="w-full space-y-3 p-2 rounded-lg bg-primary/15 break-word">
            <p className="break-word">
              عنوان: <b>{currentTicketData.subject}</b>
            </p>
            <p className="break-word">
              ایجاد کننده: <b>{currentTicketData.user?.name}</b>
            </p>
            <p className="pt-1">
              وضعیت:{' '}
              {currentTicketData.is_open ? (
                <span className="text-teal-500">
                  <LockOpenIcon className="inline size-4" /> باز
                </span>
              ) : (
                <span className="text-rose-500">
                  <LockIcon className="inline size-4" /> بسته
                </span>
              )}
            </p>
          </div>
          <br />
          <div className="flex flex-col items-start justify-start flex-1 gap-4">
            <div className="bg-primary/15 mx-auto text-xs rounded-md p-2">
              {formatPersianDate(date)}
            </div>
            <div className="flex gap-1 justify-start">
              <Avatar
                src={
                  currentTicketData.user?.profile_picture
                    ? `${import.meta.env.VITE_APP_API_URL}/${
                        currentTicketData.user.profile_picture
                      }`
                    : ''
                }
                className="size-10 border-2 border-primary"
              />
              <div className="max-w-[80%] p-2 rounded-md bg-primary/15 break-word">
                <p className="break-word">{currentTicketData.content}</p>
                <p className="text-xs mr-auto text-end mt-2">
                  {time?.slice(0, 5)}
                </p>
              </div>
            </div>
            {currentTicketData.replies?.map((message, index) => {
              const prevMessage = currentTicketData.replies[index - 1];
              const [prevMessageDate] =
                prevMessage?.date_time?.split(' ') ?? [];
              const [messageDate, messageTime] = message.date_time.split(' ');
              let dateSeprator;
              if (
                (index === 0 && messageDate !== date) ||
                (prevMessageDate && messageDate !== prevMessageDate)
              ) {
                dateSeprator = (
                  <div className="bg-primary/15 mx-auto text-xs rounded-md p-2">
                    {formatPersianDate(messageDate)}
                  </div>
                );
              }
              return (
                <Fragment key={index}>
                  {dateSeprator}
                  <div
                    className={
                      message.type === 'user_reply'
                        ? 'flex gap-1 justify-start'
                        : 'flex flex-row-reverse gap-1 justify-end self-end'
                    }
                  >
                    <Avatar
                      src={
                        message.type === 'user_reply'
                          ? currentTicketData.user?.profile_picture
                            ? `${import.meta.env.VITE_APP_API_URL}/${
                                currentTicketData.user.profile_picture
                              }`
                            : ''
                          : logo
                      }
                      className="size-10 border-2 border-primary"
                    />
                    <div className="max-w-[80%] p-2 rounded-md bg-primary/15 break-word">
                      {message.type === 'super_user_reply' && (
                        <p className="text-sm font-bold">
                          {message.user_name} <sup>(پشتیبانی)</sup>
                        </p>
                      )}
                      <p className="break-word">{message.content}</p>
                      <p className="text-xs mr-auto text-end mt-2">
                        {messageTime.slice(0, 5)}
                      </p>
                    </div>
                  </div>
                </Fragment>
              );
            })}
          </div>
          <br />
          <Textarea
            label="متن پاسخ"
            required
            className="col-span-4"
            {...register('content', {
              required: true,
              maxLength: {
                value: 500,
                message: 'حداکثر تعداد کاراکتر مجاز 500 حرف میباشد',
              },
            })}
            rows={6}
            error={errors.content}
          />
          <div className="flex items-center justify-end gap-5 w-full mt-5">
            <Link to={appointmentRoutes.support_tickets}>
              <Button variant="outline" size="lg">
                بازگشت
              </Button>
            </Link>
            <Button
              className="flex-1 max-w-40"
              size="lg"
              onClick={replyTicketHandler}
              isLoading={isPending}
            >
              ثبت پاسخ
            </Button>
          </div>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};

export default ViewTicket;
