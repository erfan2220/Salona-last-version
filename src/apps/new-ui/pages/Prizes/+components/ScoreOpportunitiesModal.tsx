import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetScoreOpportunities } from "@/apps/appointment/services/Prize";
import { ErrorComponentFallback } from "@/components/ErrorComponentFallback";
import { GemIcon } from "lucide-react";
import { Accordion } from "@radix-ui/react-accordion";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}
const ScoreOpportunitiesModal = ({ isOpen, onClose }: Props) => {
  const { data, isLoading, isError, error, refetch } =
    useGetScoreOpportunities();
  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="md"
        title="دریافت الماس بیشتر"
        footer={
          <Button
            onClick={onClose}
            className="w-full rounded-full h-12 bg-white border-2 border-[#999999] text-[#666666] hover:text-white"
          >
            بستن
          </Button>
        }
      >
        <div className="max-h-80 overflow-y-auto">
          {isError ? (
            <ErrorComponentFallback error={error} refetch={refetch} />
          ) : isLoading ? (
            <div className="w-full flex flex-col gap-6 p-5">
              {new Array(10).fill("").map((_, index) => (
                <Skeleton key={index} className="w-full h-20" />
              ))}
            </div>
          ) : data && data.length > 0 ? (
            <Accordion
              type="single"
              collapsible
              className="w-full space-y-4 p-5"
            >
              {data.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={index.toString()}
                  className="w-full p-3 gap-5 bg-white border border-gray-200 rounded-lg shadow-sm"
                >
                  <div className="w-full flex items-center gap-3 justify-between">
                    <div className="flex flex-1 flex-col gap-2">
                      <p className="font-bold text-sm md:text-base">
                        {item.name}
                      </p>
                      <p className="font-bold text-sm md:text-base text-sky-500">
                        <GemIcon className="inline -mt-1 size-4" /> {item.score}{" "}
                        الماس
                      </p>
                    </div>
                    <div>
                      <AccordionTrigger className="text-sm">
                        توضیحات
                      </AccordionTrigger>
                    </div>
                  </div>
                  <AccordionContent className="border-t py-2 bg-[#F5F9FA]">
                    {item.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center flex items-center justify-center flex-col py-10 px-5 gap-2">
              <GemIcon className="size-24 text-gray-300" />
              <p className="text-gray-500">
                لیست فرصت‌های دریافت الماس‌ خالی میباشد.
              </p>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
};

export default ScoreOpportunitiesModal;
