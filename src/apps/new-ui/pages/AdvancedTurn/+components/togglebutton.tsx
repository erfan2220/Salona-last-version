import { Label } from "@/components/ui/label"
import { Switch } from "./Switch"

interface SwitchGroupItem {
  id: string;
  title: string;
}

interface SwitchGroupProps {
  items: SwitchGroupItem[];
}

export function SwitchGroup({ items }: SwitchGroupProps) {
  return (
    <div className="flex flex-col space-y-[32px]">
      {items.map((item) => (
        <div key={item.id} className="flex items-center">
          <Switch id={item.id} className="mr-3" />
          <Label htmlFor={item.id} className="mr-[16px] font-vazirmatn text-[16px] font-[400] leading-[24px]">{item.title}</Label>
        </div>
      ))}
    </div>
  );
}
