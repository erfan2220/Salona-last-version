import { useState } from 'react';
import toast from 'react-hot-toast';

export const useCopy = () => {
  const [state, setState] = useState<'default' | 'success' | 'loading'>(
    'default',
  );
  const onCopyHandler = (text: string): void => {
    setState('loading');
    setTimeout(() => {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setState('success');
          setTimeout(() => {
            setState('default');
          }, 1500);
        })
        .catch((error) => {
          toast.error('خطا در کپی اطلاعات،  لطفا مجددا تلاش نمایید');
          // eslint-disable-next-line no-console
          console.error('Error copying text:', error);
          setState('default');
        });
    }, 500);
  };
  return { state, onCopy: onCopyHandler };
};
