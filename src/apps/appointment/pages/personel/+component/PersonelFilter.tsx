import {
  SelectContent,
  SelectItem,
  SelectPrimitive,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PersonelStatusType } from '@/apps/appointment/utils/types';

interface Props {
  value: PersonelStatusType;
  onChange: (v: PersonelStatusType) => void;
}
const PersonelFilter = ({ value, onChange }: Props) => {
  return (
    <div className="flex flex-col">
      <label className="block mb-1">نمایش بر اساس</label>
      <SelectPrimitive.Root value={value} onValueChange={onChange}>
        <SelectTrigger
          dir="rtl"
          className="min-w-[200px] bg-primary/15 rounded-full"
        >
          <SelectValue placeholder="انتخاب نشده" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">همه </SelectItem>
          <SelectItem value="accepted" className="text-green-600">
            درحال همکاری
          </SelectItem>
          <SelectItem value="pending" className="text-yellow-600">
            در انتظار پاسخ
          </SelectItem>
          <SelectItem value="rejected" className="text-red-600">
            درخواست رد شده
          </SelectItem>
          <SelectItem value="canceled" className="text-red-600">
            اتمام همکاری
          </SelectItem>
        </SelectContent>
      </SelectPrimitive.Root>
    </div>
  );
};

export default PersonelFilter;
