import * as React from "react";

import { cn } from "@/utils/cn";
import { FieldError } from "react-hook-form";
import { HoverTooltip } from "./tooltip";
import { CircleHelpIcon } from "lucide-react";
import { Dot } from "lucide-react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  tooltip?: string;
  error?: FieldError;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, tooltip, error, required, ...props }, ref) => {
    return (
      <div className={cn("w-full", className)}>
        {label ? (
          <label htmlFor={props.id} className="flex items-center mb-1">
            <Dot size={20} /> {label}
            {required ? <sup className="text-red-500 font-bold">*</sup> : <></>}
            {tooltip && (
              <HoverTooltip label={tooltip}>
                <div className="p-2 rounded-full inline">
                  <CircleHelpIcon className="size-5 text-gray-500" />
                </div>
              </HoverTooltip>
            )}
          </label>
        ) : (
          <></>
        )}
        <textarea
          className={cn(
            "bg-white border-2 border-[#00000066] flex min-h-[60px] w-full rounded-2xl px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 resize-none",
            error && "border-red-500 bg-red-50"
          )}
          ref={ref}
          {...props}
        />
        {error ? (
          <p className="text-red-500 text-sm mt-1">
            {error?.type === "required"
              ? "پر کردن این فیلد الزامی میباشد"
              : error?.message
              ? error?.message?.toString()
              : "لطفا مقادیر معتبر وارد نمایید"}
          </p>
        ) : (
          <></>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
