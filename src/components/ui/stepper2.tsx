import { cn } from "@/utils/cn";
import { Button } from "./button";

type Props = {
  steps: { id: number; title: string }[];
  currentStep: number;
  chageCurrentStep?: (step: number) => void;
};

export const Stepper2 = ({ steps, currentStep, chageCurrentStep }: Props) => {
  return (
    <div className="relative">
      <div className="flex w-full items-start gap-6">
        {steps?.map((step, index) => {
          const isActive = currentStep === index + 1;

          return (
            <div
              key={index}
              className="relative flex flex-col items-center justify-center w-full"
            >
              <div className="flex flex-col items-center text-center">
                <h4
                  className={cn(
                    "whitespace-nowrap text-sm font-semibold transition lg:text-base pb-1",
                    isActive && "border-b-4 border-[#AA00FF] text-[#AA00FF]"
                  )}
                >
                  {step.title}
                </h4>
              </div>

              <Button
                onClick={() => {
                  if (chageCurrentStep) {
                    chageCurrentStep(index + 1);
                  }
                }}
                variant="ghost"
                className={cn(
                  "bg-transparent shadow-none hover:bg-transparent",
                  isActive && "text-[#AA00FF]"
                )}
              >
                {/* {index + 1} */}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
