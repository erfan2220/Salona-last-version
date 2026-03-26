import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { useState } from "react";

interface Props {
    tabs: Array<any>;
}

const TabsUnderlinedDemo: React.FC<Props> = ({ tabs }) => {
    const [currentTab, setCurrentTab] = useState(tabs[0].value);

    //   const handleNext = () => {
    //     const currentIndex = tabs.findIndex((tab) => tab.value === currentTab);
    //     if (currentIndex < tabs.length - 1) {
    //       setCurrentTab(tabs[currentIndex + 1].value);
    //     }
    //   };

    return (
        <Tabs
            value={currentTab}
            onValueChange={setCurrentTab}
            className="w-full max-w-2xl bg-white justify-center items-center mx-auto self-center"
            dir="rtl"
        >
            <TabsList className="w-full top-[86px] mb-5 p-0 flex justify-between sticky z-20 bg-white max-w-2xl mx-auto items-center">
                {tabs.map((tab) => (
                    <TabsTrigger
                        key={tab.value}
                        value={tab.value}
                        className={`
                        w-1/3 h-full rounded-none border-b-2 
                        text-[16px] font-vazirmatn 
                        text-black 
                        border-transparent
                        data-[state=active]:text-[#AA00FF] 
                        data-[state=active]:border-[#AA00FF]
                        bg-white
                        data-[state=active]:bg-white`}
                    >
                        {tab.name}
                    </TabsTrigger>
                ))}
            </TabsList>
            {tabs.map((tab) => (
                <TabsContent key={tab.value} value={tab.value}>
                    {typeof tab.content === "string" ? (
                        <code>{tab.content}</code>
                    ) : (
                        <tab.content
                        //   onNext={
                        //     tab.value === "تخفیفکده" || tab.value === "پیامک وفاداری"
                        //       ? handleNext
                        //       : undefined
                        //   }
                        />
                    )}
                </TabsContent>
            ))}
        </Tabs>
    );
};

export default TabsUnderlinedDemo;
