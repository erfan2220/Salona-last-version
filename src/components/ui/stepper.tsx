import { cn } from '@/utils/cn';
import { Check, Circle } from 'lucide-react';
import { Button } from './button';

type Props = {
  steps: { title: string; description: string }[];
  currentStep: number;
  chageCurrentStep?: (step: number) => void;
};

export const Stepper = ({ steps, currentStep, chageCurrentStep }: Props) => {
  return (
    <div className="relative">
      <div className="flex w-full items-start gap-2">
        {steps?.map((step, index) => {
          const status =
            currentStep === index + 1
              ? 'current'
              : currentStep > index + 1
                ? 'passed'
                : 'next';
          return (
            <div
              key={index}
              className="gap-2 group data-[disabled]:pointer-events-none relative flex w-full flex-col items-center justify-center"
            >
              {steps.length !== index + 1 && (
                <div className="group-data-[disabled]:bg-stone-300 group-data-[disabled]:opacity-500 absolute right-[calc(50%+20px)] left-[calc(-50%+10px)] top-5 block h-0.5 shrink-0 rounded-full bg-stone-300 group-data-[state=completed]:bg-primary"></div>
              )}
              <Button
                onClick={() => {
                  if (chageCurrentStep) {
                    chageCurrentStep(index + 1);
                  }
                }}
                className={cn(
                  'justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 text-primary-foreground shadow h-9 w-9 p-1 flex flex-col items-center text-center gap-1 z-10 rounded-full shrink-0',
                  status === 'passed' && 'bg-primary hover:bg-primary/90',
                  status === 'current' &&
                    'ring-2 ring-ring ring-offset-2 ring-offset-background bg-primary hover:bg-primary/90',
                  status === 'next' &&
                    'bg-background hover:bg-accent border border-input text-accent-foreground',
                )}
              >
                {status === 'current' ? (
                  <Circle className="size-5" />
                ) : status === 'passed' ? (
                  <Check className="size-4" />
                ) : (
                  <Circle className="size-3" />
                )}
              </Button>
              <div className="mt-3 flex flex-col items-center text-center">
                <h4 className="whitespace-nowrap text-sm font-semibold transition lg:text-base">
                  {step.title}
                </h4>
                <p className="text-xs text-muted-foreground transition lg:text-sm">
                  {/* sr-only md:not-sr-only */}
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
