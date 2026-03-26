import { Dispatch, forwardRef, SetStateAction, useLayoutEffect } from 'react';
import {
  loadCaptchaEnginge,
  LoadCanvasTemplateNoReload,
} from 'react-simple-captcha';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { RotateCcwIcon } from 'lucide-react';
import { cn } from '@/utils/cn';
import { numberOnInputHandler } from '@/utils/fa-to-en-numbers';

type Props = {
  inputClassName?: string;
  value: string;
  onChange: Dispatch<SetStateAction<string>>;
};

const Captcha = forwardRef<HTMLInputElement, Props>(
  ({ inputClassName, value, onChange }, ref) => {
    const loadCaptchaEngingeHandler = () =>
      loadCaptchaEnginge(5, 'transparent', 'black', 'numbers');
    useLayoutEffect(() => {
      loadCaptchaEngingeHandler();
    }, []);
    return (
      <div className="w-full flex items-center rounded-full overflow-hidden border shadow-sm border-[1px] border-[#000] border-opacity-40">
        <Input
          ref={ref}
          wrapperClassName="w-full bg-transparent "
          className={cn('rounded-l-none', inputClassName)}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="عبارت امنیتی"
          onInput={numberOnInputHandler}
        />
        <div className="flex items-center bg-gray-100 h-full">
          <Button
            onClick={loadCaptchaEngingeHandler}
            type="button"
            variant="ghost"
            size="sm"
          >
            <RotateCcwIcon />
          </Button>
          <LoadCanvasTemplateNoReload />
        </div>
      </div>
    );
  },
);

export default Captcha;
