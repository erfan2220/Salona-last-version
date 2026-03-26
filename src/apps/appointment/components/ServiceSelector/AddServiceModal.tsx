import { Dispatch, SetStateAction } from 'react';
import { Modal } from '@/components/ui/modal';
import { useAddUserService } from '@appointment/services/Service';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const intialUserServiceForm = { newServiceTitle: '' };

const AddServiceModal = ({
  show,
  setShow,
  onAddNewService,
}: {
  show: boolean;
  setShow: Dispatch<SetStateAction<boolean>>;
  onAddNewService: (newServiceTitle: string) => void;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<{
    newServiceTitle: string;
  }>({ defaultValues: intialUserServiceForm });
  const { mutate: addUserService, isPending: addUserServicePending } =
    useAddUserService();
  const addUserServiceHandler = handleSubmit((data) => {
    addUserService(
      { service: data.newServiceTitle },
      {
        onSuccess: (response) => {
          if (response.status >= 200 && response.status < 300) {
            setShow(false);
            onAddNewService(data.newServiceTitle);
            reset(intialUserServiceForm);
          }
        },
      },
    );
  });

  return (
    <Modal
      isOpen={show}
      onClose={() => setShow(false)}
      size="sm"
      title="افزودن خدمات"
      position="top"
    >
      <form
        className="grid grid-cols-1 gap-5 py-3 px-5"
        onSubmit={addUserServiceHandler}
      >
        <Input
          label="نام خدمات جدید"
          required
          {...register('newServiceTitle', {
            required: true,
            maxLength: {
              value: 30,
              message: 'حداکثر تعداد کاراکتر مجاز 30 حرف میباشد',
            },
          })}
          error={errors.newServiceTitle}
        />
        <Button
          type="submit"
          className="rounded-full mt-2"
          isLoading={addUserServicePending}
        >
          ثبت
        </Button>
      </form>
    </Modal>
  );
};

export default AddServiceModal;
