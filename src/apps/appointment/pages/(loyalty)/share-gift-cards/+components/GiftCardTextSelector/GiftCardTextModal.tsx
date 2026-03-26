import { Dispatch, SetStateAction } from 'react';
import { Modal } from '@/components/ui/modal';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const intialUserServiceForm = { customCardText: '' };

const GiftCardTextModal = ({
  show,
  setShow,
  onSubmitCustomText,
}: {
  show: boolean;
  setShow: Dispatch<SetStateAction<boolean>>;
  onSubmitCustomText: (customCardText: string) => void;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<{
    customCardText: string;
  }>({ defaultValues: intialUserServiceForm });
  const addUserServiceHandler = handleSubmit((data) => {
    setShow(false);
    onSubmitCustomText(data.customCardText);
    reset(intialUserServiceForm);
  });

  return (
    <Modal
      isOpen={show}
      onClose={() => setShow(false)}
      size="sm"
      title="متن کارت هدیه"
      position="top"
    >
      <form
        className="grid grid-cols-1 gap-5 py-3 px-5"
        onSubmit={addUserServiceHandler}
      >
        <Input
          label="متن دلخواه روی کارت"
          required
          {...register('customCardText', {
            required: true,
            maxLength: {
              value: 20,
              message: 'حداکثر تعداد کاراکتر مجاز 20 حرف میباشد',
            },
          })}
          error={errors.customCardText}
        />
        <Button type="submit" className="rounded-full mt-2">
          ثبت
        </Button>
      </form>
    </Modal>
  );
};

export default GiftCardTextModal;
