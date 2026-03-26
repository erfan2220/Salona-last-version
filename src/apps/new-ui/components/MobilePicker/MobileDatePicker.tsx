import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import Picker from './+components/index';

function renderOptions(options: string[]) {
  return options.map((option) => (
    <Picker.Item key={option} value={option}>
      {({ selected }) => (
        <div
          className={`text-lg ${
            selected ? `font-semibold` : 'text-neutral-400'
          }`}
        >
          {option}
        </div>
      )}
    </Picker.Item>
  ));
}
interface Props {
  value?: string | null;
  onChange: (newValue: string) => void;
  label?: string;
  required?: boolean;
}
const MobileDatePicker = ({ value, onChange, label, required }: Props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [pickerValue, setPickerValue] = useState({
    day: '15',
    month: '10',
    year: '1380',
  });
  const onSubmit = () => {
    onChange(`${pickerValue.year}-${pickerValue.month}-${pickerValue.day}`);
    setModalOpen(false);
  };
  useEffect(() => {
    if (modalOpen && value) {
      const [year, month, day] = value.split('-');
      setPickerValue({
        day,
        month,
        year,
      });
    }
  }, [modalOpen]);

  return (
    <div>
      <Input
        label={label}
        required={required}
        value={value ?? ''}
        className="text-center placeholder:text-center"
        placeholder="--/--/--"
        onFocus={() => setModalOpen(true)}
      />
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        className="p-2 pt-12 max-w-80 rounded-lg"
        size="md"
      >
        <Picker
          dir="ltr"
          className="px-4"
          value={pickerValue}
          onChange={setPickerValue}
          wheelMode="natural"
        >
          <Picker.Column name="year">
            {renderOptions(
              Array.from({ length: 1404 - 1300 + 1 }, (_, i) =>
                (1300 + i).toString(),
              ),
            )}
          </Picker.Column>
          <span className="text-2xl mt-24">/</span>
          <Picker.Column name="month">
            {renderOptions(
              new Array(12)
                .fill('')
                .map((_, i) => (i + 1).toString().padStart(2, '0')),
            )}
          </Picker.Column>
          <span className="text-2xl mt-24">/</span>
          <Picker.Column name="day">
            {renderOptions(
              new Array(31)
                .fill('')
                .map((_, i) => (i + 1).toString().padStart(2, '0')),
            )}
          </Picker.Column>
        </Picker>
        <div className="w-full flex items-center justify-end gap-3 pt-3 mt-5">
          <Button variant="outline" onClick={() => setModalOpen(false)}>
            لغو
          </Button>
          <Button className="px-10" onClick={onSubmit}>
            تأیید
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default MobileDatePicker;
