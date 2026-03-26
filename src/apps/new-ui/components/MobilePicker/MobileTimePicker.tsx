import { useEffect, useState } from 'react';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import Picker from './+components/index';

function renderOptions(options: string[]) {
  return options.map((option) => (
    <Picker.Item key={option} value={option}>
      {({ selected }) => (
        <div
          className={`text-3xl ${
            selected ? `font-bold text-[#AA00FF]` : 'text-neutral-400'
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
}

const MobileTimePicker = ({ value, onChange }: Props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [pickerValue, setPickerValue] = useState({
    hour: '00',
    minute: '30',
  });

  const onSubmit = () => {
    onChange(`${pickerValue.hour}:${pickerValue.minute}`);
    setModalOpen(false);
  };

  useEffect(() => {
    if (modalOpen && value) {
      const [hour, minute] = value.split(':');
      setPickerValue({
        hour,
        minute,
      });
    }
  }, [modalOpen]);

  return (
    <>
   
      <div
        onClick={() => setModalOpen(true)}
        className={`h-32 shadow-md rounded-xl border-2 flex flex-col items-center justify-center cursor-pointer ${
          value ? "border-[#AA00FF66] text-[#AA00FF]" : "border-[#F7EEFF] text-[#2D0A48]"
        }`}
      >
        {value ? (
          <>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm mt-2">ساعت انتخابی</p>
          </>
        ) : (
          <>
            <p className="text-4xl font-bold">+</p>
            <p className="text-sm text-center font-bold mt-2">افزودن ساعت</p>
          </>
        )}
      </div>

      {/* modal TimePicker */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        className="p-6 rounded-lg w-full max-w-sm"
      >
        <div className="flex flex-col items-center w-full">
      {/* ====clock on top */}
          <div className="mb-6 text-center">
            <p className="text-2xl font-bold">
              {pickerValue.hour}:{pickerValue.minute}
            </p>
            <p className="text-sm text-gray-500 mt-1">ساعت انتخابی</p>
          </div>

          <div className="flex items-center justify-center w-full">
            
            
{/* =====time picker part===== */}
            <div className='flex justify-center items-center'>
              <div className="flex-1 flex justify-start">
              <Picker
                dir="rtl"
                className="px-4"
                value={pickerValue}
                onChange={setPickerValue}
                wheelMode="natural"
              >
                <Picker.Column name="minute">
                  {renderOptions(
                    new Array(60)
                      .fill('')
                      .map((_, i) => i.toString().padStart(2, '0')),
                  )}
                </Picker.Column>
              </Picker>
            </div>

<div className="mx-2 flex items-center justify-center h-full">
              <span className="text-4xl">:</span>
            </div>
            <div className="flex-1 flex justify-end">
              <Picker
                dir="rtl"
                className="px-4"
                value={pickerValue}
                onChange={setPickerValue}
                wheelMode="natural"
              >
                <Picker.Column name="hour">
                  {renderOptions(
                    new Array(24)
                      .fill('')
                      .map((_, i) => i.toString().padStart(2, '0')),
                  )}
                </Picker.Column>
              </Picker>
            </div>
          </div>
            </div>

         {/* ====ok and cancel button ==== */}
          <div className="w-full flex items-center justify-center gap-4 pt-8 mt-4">
            <Button 
              variant="outline" 
              className="px-8 py-3 text-lg"
              onClick={() => setModalOpen(false)}
            >
              لغو
            </Button>
            <Button 
              className="px-10 py-3 text-lg bg-[#AA00FF]"
              onClick={onSubmit}
            >
              تأیید
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default MobileTimePicker;