import { SwitchGroup } from "./togglebutton";

interface CardItem {
  id: string;
  title: string;
  buttonTitle: string;
}

interface CardProps {
  items: CardItem[];
}


export function ReminderCards({items} : CardProps) {
  return (
    items.map((item) => 
    <div className="w-full max-w-2xl h-[151px] py-4 bg-[#00000005] text-right rtl space-y-4 mt-[16px]">
      <SwitchGroup items={[{id: item.id, title: item.title}]}/>

      <p className="pr-3 text-[16px] font-[400] text-gray-700 font-vazirmatn">شما میتوانید هم اکنون این قابلیت را خریداری نمایید</p>

      <div className="flex gap-2 items-center justify-between px-2" dir="rtl">
        <button className="bg-white flex-1 font-vazirmatn text-purple-600 border-[2px] border-purple-500 rounded-full px-6 py-2 font-medium hover:bg-purple-600 hover:text-white transition-colors rtl">{item.buttonTitle}</button>
        <div className="bg-white flex items-center justify-center w-[37px] h-[37px] text-purple-500 rounded-full rtl border-purple-500 border-[2px] text-[22px] font-vazirmatn font-medium">
          ؟
        </div>
      </div>
    </div>
    )
  );
}
