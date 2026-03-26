import { Modal } from '@/components/ui/modal';
import {
  SelectContent,
  SelectItem,
  SelectPrimitive,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import physicalCardAVector from '@card/assets/images/physicalCardA.png';
import physicalCardBVector from '@card/assets/images/physicalCardB.png';
import physicalCardCVector from '@card/assets/images/physicalCardC.png';
import physicalCardDVector from '@card/assets/images/physicalCardD.png';
import physicalCardEVector from '@card/assets/images/physicalCardE.png';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const array = [
  { image: physicalCardAVector, label: 'A' },
  { image: physicalCardBVector, label: 'B' },
  { image: physicalCardCVector, label: 'C' },
  { image: physicalCardDVector, label: 'D' },
  { image: physicalCardEVector, label: 'E' },
];

interface Props {
  value: string;
  onChange: (v: string) => void;
}
const PhysicalCardSelector = ({ value, onChange }: Props) => {
  const [showModalItem, setShowModalItem] = useState<
    | {
        image: string;
        label: string;
      }
    | undefined
  >();
  const onSubmit = (newValue?: string) => {
    onChange(newValue ?? value);
    setShowModalItem(undefined);
  };

  return (
    <>
      <div className="flex flex-col">
        <label className="block mb-1">نوع کارت</label>
        <SelectPrimitive.Root
          value={value}
          onValueChange={(v) => {
            if (v === '---') {
              onChange('');
            } else {
              const findedItem = array.find((item) => item.label === v);
              setShowModalItem(findedItem);
            }
          }}
        >
          <SelectTrigger
            dir="rtl"
            className="min-w-[180px] bg-primary/15 rounded-full"
          >
            {value ? (
              <SelectValue placeholder="بدون کارت فیزیکی" />
            ) : (
              'بدون کارت فیزیکی'
            )}
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="---">بدون کارت فیزیکی</SelectItem>
            {array.map((item, index) => (
              <SelectItem key={index} value={item.label}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </SelectPrimitive.Root>
      </div>
      <Modal
        title="تصویر نوع کارت"
        size="sm"
        isOpen={!!showModalItem}
        onClose={() => onSubmit()}
        footer={
          <div className="flex items-center justify-end gap-5">
            <Button variant="outline" onClick={() => onSubmit()}>
              بستن
            </Button>
            <Button
              className="px-16"
              onClick={() => onSubmit(showModalItem?.label)}
            >
              انتخاب
            </Button>
          </div>
        }
      >
        <div className="py-3 px-5 flex flex-col items-center justify-center">
          <img className="w-full h-auto" src={showModalItem?.image} />
        </div>
      </Modal>
    </>
  );
};

export default PhysicalCardSelector;
