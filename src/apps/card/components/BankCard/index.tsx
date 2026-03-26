import { CheckIcon, CopyIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { BankIcon } from './BankIcon';
import { useCopy } from '@/hooks/useCopy';

export const BankCard = ({
  cardOwnerName,
  cardNumber,
}: {
  cardOwnerName: string;
  cardNumber: string;
}) => {
  const [bankName, setBankName] = useState('');
  const { state: copyState, onCopy } = useCopy();
  return (
    <div className="flex flex-col gap-5 p-3 items-center justify-center w-full mx-auto md:w-[500px] h-[500px]">
      <div className="relative w-full md:w-96 h-60 shadow-sm flex flex-col p-5 justify-between gap-2 rounded-xl bg-primary text-white bg-[url('@card/assets/images/bank_card_bg.png')] bg-center bg-cover">
        <div className="w-full flex items-center justify-between gap-5">
          <BankIcon
            digits={cardNumber.replace(/-/g, '')}
            size="50px"
            onFindBankName={setBankName}
          />
        </div>
        <p className="text-center text-2xl" dir="ltr">
          {cardNumber}
        </p>
        <div className="w-full flex items-center justify-between gap-5">
          <div className="flex-1 flex flex-col">
            <p>{bankName}</p>
            <p>{cardOwnerName}</p>
          </div>
          <div className="flex flex-col">
            <p>انقضاء</p>
            <p>**/**</p>
          </div>
        </div>
      </div>
      <Button
        onClick={() => onCopy(cardNumber.replace(/-/g, ''))}
        isLoading={copyState === 'loading'}
        className={copyState === 'success' ? 'animate-pulse duration-500' : ''}
      >
        کپی کردن شماره کارت
        {copyState === 'success' ? <CheckIcon /> : <CopyIcon />}
      </Button>
    </div>
  );
};
