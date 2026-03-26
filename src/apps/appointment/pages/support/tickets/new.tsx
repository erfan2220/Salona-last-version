import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { appointmentRoutes } from '@appointment/routes';
import { useSetTicket } from '@appointment/services/Ticket';

const initialTicket = { subject: '', content: '' };

const NewTicket = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    defaultValues: initialTicket,
  });
  // ============================================
  // =========== CREATE OR UPDATE ===============
  // ============================================
  const { mutate: setTicket, isPending } = useSetTicket();
  const setTicketHandler = handleSubmit((data) => setTicket(data));
  // ============================================

  return (
    <div className="min-h-screen flex flex-col">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-32 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          ثبت تیکت جدید
        </p>
      </div>
      <div className="w-full max-w-3xl mx-auto flex flex-col gap-6 items-center justify-center mb-8 mt-4 p-5 md:p-10">
        <Input
          label="موضوع"
          required
          {...register('subject', {
            required: true,
            maxLength: {
              value: 30,
              message: 'حداکثر تعداد کاراکتر مجاز 30 حرف میباشد',
            },
          })}
          error={errors.subject}
          wrapperClassName="w-full"
        />
        <Textarea
          label="متن پیام"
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
      </div>
      <div className="w-full fixed bottom-0 right-0 flex items-center justify-center p-3 z-10">
        <div className="max-w-3xl flex items-center justify-end gap-5 w-full bg-white p-3 rounded-md shadow-md border-t">
          <Link to={appointmentRoutes.support_tickets}>
            <Button variant="outline" size="lg">
              بازگشت
            </Button>
          </Link>
          <Button
            className="flex-1 max-w-40"
            size="lg"
            onClick={setTicketHandler}
            isLoading={isPending}
          >
            ثبت تیکت
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NewTicket;
