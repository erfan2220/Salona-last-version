import { useRef, useState } from 'react';
import { PlusIcon } from 'lucide-react';
import { Select, SelectItem } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useGetUserInfo } from '@appointment/services/User';
import AddServiceModal from '@appointment/components/ServiceSelector/AddServiceModal';
import { Control, FieldError, RegisterOptions } from 'react-hook-form';

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, unknown>;
  error?: FieldError;
  rules?: Omit<
    RegisterOptions,
    'setValueAs' | 'disabled' | 'valueAsNumber' | 'valueAsDate'
  >;
  required?: boolean;
  onAddNewService: (newServiceTitle: string) => void;
  afterOnchange?: (newValue: string) => void;
}

const ServiceSelector = ({ onAddNewService, ...otherProps }: Props) => {
  const emptyOptionRef = useRef<HTMLDivElement | null>(null);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const { data: userInfo } = useGetUserInfo();

  return (
    <>
      <Select label="خدمات" name="service" {...otherProps}>
        {userInfo?.current_user?.services &&
        userInfo.current_user.services.length > 0 ? (
          <>
            {userInfo.current_user.services.map((service, index) => (
              <SelectItem key={index} value={service}>
                {service}
              </SelectItem>
            ))}
            <hr className="my-2" />
            <div
              className="p-2 flex flex-col sm:flex-row items-center justify-between gap-3"
              dir="rtl"
            >
              <span className="text-xs md:text-sm text-gray-600">
                آیا خدمات مورد نظر شما در لیست وجود ندارد؟
              </span>
              <Button
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowServiceModal(true);
                }}
              >
                افزودن خدمات
                <PlusIcon />
              </Button>
            </div>
          </>
        ) : (
          <div
            dir="rtl"
            className="text-center flex flex-col items-center justify-center gap-5 p-3"
          >
            <p className="text-sm text-gray-600">
              لیست خدمات شما خالی میباشد.
              <br />
              برای افزودن خدمات از دکمه زیر استفاده نمایید.
            </p>
            <Button
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setShowServiceModal(true);
              }}
            >
              افزودن خدمات
              <PlusIcon />
            </Button>
          </div>
        )}
        <SelectItem
          ref={emptyOptionRef}
          value={undefined}
          className="p-0 w-0 hidden"
        ></SelectItem>
      </Select>
      <AddServiceModal
        show={showServiceModal}
        setShow={setShowServiceModal}
        onAddNewService={(newServiceTitle) => {
          emptyOptionRef.current?.click();
          setTimeout(() => {
            onAddNewService(newServiceTitle);
          }, 0);
        }}
      />
    </>
  );
};

export default ServiceSelector;
