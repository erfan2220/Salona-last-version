import { useState } from "react";

interface DescriptionItem {
  title: string;
  placeholder: string;
}

interface DescriptionInputsProps {
  items: DescriptionItem[];
}

export function DescriptionInputs({ items }: DescriptionInputsProps) {
  const [values, setValues] = useState<string[]>(items.map(() => ""));

  const handleChange = (index: number, value: string) => {
    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);
  };

  return (
    <div className="flex flex-col justify-center items-center space-y-6 text-right rtl mt-7 pr-7">
      {items.map((item, index) => {
        const value = values[index];
        const isOverLimit = value.length > 200;

        return (
          <div key={index}>
            <p className="mb-1 text-[14px] font-vazirmatn leading-[33px] font-[500] text-black">•&nbsp;&nbsp;&nbsp;{item.title}</p>
            <textarea
              placeholder={item.placeholder}
              value={value}
              onChange={(e) => handleChange(index, e.target.value)}
              className={`
                justify-center self-center 
                w-[358px] h-[128px] p-3 text-[14px] font-vazirmatn rounded-lg border
                outline-none resize-none transition
                ${isOverLimit ? 'border-red-700' : 'focus:border-purple-600 border-gray-400'}
                placeholder:text-gray-400
              `}
              maxLength={500} 
            />
            {isOverLimit && (
              <p className="text-[12px] text-red-700 font-vazirmatn">
                تعداد حروف وارد شده {value.length} عدد می‌باشد. (تعداد حروف مجاز ۲۰۰ عدد است)
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
