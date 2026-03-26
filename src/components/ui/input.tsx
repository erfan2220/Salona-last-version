import * as React from 'react';
import { FieldError } from 'react-hook-form';
import { cn } from '@/utils/cn';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  wrapperClassName?: string;
  label?: string | React.ReactNode;
  error?: FieldError;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      wrapperClassName = '',
      className,
      type,
      label,
      error,
      required,
      ...props
    },
    ref,
  ) => {
    return (
      <div className={wrapperClassName}>
        {label ? (
          <label htmlFor={props.id} className="block mb-1">
            {label}
            {required ? <sup className="text-red-500 font-bold">*</sup> : <></>}
          </label>
        ) : (
          <></>
        )}
        <input
          type={type}
          className={cn(
            ' rounded-full py-5 flex h-9 w-full border border-input px-3 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-red-500 bg-red-50',
            className,
          )}
          ref={ref}
          {...props}
        />
        {error ? (
          <p className="text-red-500 text-sm mt-1">
            {error?.type === 'required'
              ? 'پر کردن این فیلد الزامی میباشد'
              : error?.message
                ? error?.message?.toString()
                : 'لطفا مقادیر معتبر وارد نمایید'}
          </p>
        ) : (
          <></>
        )}
      </div>
    );
  },
);
Input.displayName = 'Input';

export { Input };
