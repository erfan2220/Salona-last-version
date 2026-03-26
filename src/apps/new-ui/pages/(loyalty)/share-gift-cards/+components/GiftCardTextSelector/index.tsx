import { useRef, useState } from 'react';
import { PlusIcon } from 'lucide-react';
import { Select, SelectItem } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import GiftCardTextModal from './GiftCardTextModal';
import { Control, FieldError, RegisterOptions } from 'react-hook-form';
import { STATIC_GIFT_CARD_TEXTS } from '@/utils/constants';

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, unknown>;
  error?: FieldError;
  rules?: Omit<
    RegisterOptions,
    'setValueAs' | 'disabled' | 'valueAsNumber' | 'valueAsDate'
  >;
  required?: boolean;
  onSubmitText: (newServiceTitle: string) => void;
}

const GiftCardTextSelector = ({ onSubmitText, ...otherProps }: Props) => {
  const emptyOptionRef = useRef<HTMLDivElement | null>(null);
  const [texts, setTexts] = useState(STATIC_GIFT_CARD_TEXTS);
  const [showGiftCardTextModal, setShowGiftCardTextModal] = useState(false);

  return (
    <>
      <Select label="متن روی کارت" name="text" {...otherProps}>
        {texts.map((stext) => (
          <SelectItem value={stext}>{stext}</SelectItem>
        ))}
        <hr className="my-2" />
        <div
          className="p-2 flex flex-col sm:flex-row items-center justify-between gap-3"
          dir="rtl"
        >
          <span className="text-xs md:text-sm text-gray-600">
            آیا متن مورد نظر شما در لیست وجود ندارد؟
          </span>
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setShowGiftCardTextModal(true);
            }}
          >
            نوشتن متن دلخواه
            <PlusIcon />
          </Button>
        </div>
        <SelectItem
          ref={emptyOptionRef}
          value={undefined}
          className="p-0 w-0 hidden"
        ></SelectItem>
      </Select>
      <GiftCardTextModal
        show={showGiftCardTextModal}
        setShow={setShowGiftCardTextModal}
        onSubmitCustomText={(customCardText) => {
          emptyOptionRef.current?.click();
          setTimeout(() => {
            setTexts((prev) => [...prev, customCardText]);
            onSubmitText(customCardText);
          }, 0);
        }}
      />
    </>
  );
};

export default GiftCardTextSelector;
