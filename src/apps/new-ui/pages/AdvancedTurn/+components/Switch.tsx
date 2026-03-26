import * as React from 'react';
import * as SwitchPrimitives from '@radix-ui/react-switch';
import { Control, Path, Controller, FieldValues } from 'react-hook-form';

import { cn } from '@/utils/cn';

interface SwitchProps<T extends FieldValues>
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> {
  label?: string;
  control?: Control<T, unknown>;
  name?: Path<T>;
  required?: boolean;
}

const Switch = <T extends FieldValues>({
  className,
  label,
  control,
  name,
  ...props
}: SwitchProps<T>) => {
  const _id = React.useId();
  if (control && name)
    return (
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <div className="flex items-center gap-2">
            <SwitchPrimitives.Root
              className={cn(
                'peer inline-flex h-[28px] w-[64px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[#AA00FF] data-[state=unchecked]:bg-gray-500/50',
                className,
                )}

              dir="ltr"
              onCheckedChange={field.onChange}
              id={_id}
              {...props}
            >
              <SwitchPrimitives.Thumb
                className={cn(
                    'pointer-events-none block h-[24px] w-[39px] rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-[21px] data-[state=unchecked]:translate-x-[2px]',
                )}
                />
            </SwitchPrimitives.Root>
            {label ? (
              <label
                htmlFor={_id}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {label}
              </label>
            ) : (
              <></>
            )}
          </div>
        )}
      />
    );
  return (
    <div className="flex items-center gap-2">
      <SwitchPrimitives.Root
        className={cn(
            'peer inline-flex h-[28px] w-[64px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[#AA00FF] data-[state=unchecked]:bg-gray-500/50',
            className,
            )}

        {...props}
        dir="ltr"
      >
        <SwitchPrimitives.Thumb
        className={cn(
            'pointer-events-none block h-[24px] w-[39px] rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-[21px] data-[state=unchecked]:translate-x-[2px]',
        )}
        />
      </SwitchPrimitives.Root>
      {label ? (
        <label
          htmlFor={_id}
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          {label}
        </label>
      ) : (
        <></>
      )}
    </div>
  );
};

Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
