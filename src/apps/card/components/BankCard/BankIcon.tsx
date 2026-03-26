import { FC, useEffect, useState } from 'react';
import bankIcons from '@card/assets/images/icons/bank-icons.svg';
import { BanksData } from '@card/data/banks-data';

interface IBank {
  code: string;
  name: string;
  id: string;
}

interface BankIconProps {
  digits: number | string;
  onFindBankName?: (name: string) => void;
  size?: string;
  margin?: string;
}

export const BankIcon: FC<BankIconProps> = ({
  digits,
  onFindBankName,
  size = '40px',
  margin = '8px',
}) => {
  const [element, setElement] = useState(<></>);
  useEffect(() => {
    setElement(<></>);
    if (!digits) return;

    if (digits && digits.toString().length === 16) {
      const code = digits.toString().slice(0, 6);
      const findBank = (BanksData as IBank[]).find(
        (bank) => bank.code === code,
      );

      if (findBank) {
        if (onFindBankName) onFindBankName(findBank.name);
        setElement(
          <svg
            className="c-irbankicon"
            style={{ width: size, height: size, margin }}
          >
            <use xlinkHref={`${bankIcons}#${findBank.id}`}></use>
          </svg>,
        );
      } else {
        if (onFindBankName) onFindBankName('');
        return;
      }
    } else {
      if (onFindBankName) onFindBankName('');
      return;
    }
  }, [digits, margin, onFindBankName, size]);

  return element;
};
