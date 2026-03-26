import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";

import physicalCardAVector from "@card/assets/images/physicalCardA.png";
import physicalCardBVector from "@card/assets/images/physicalCardB.png";
import physicalCardCVector from "@card/assets/images/physicalCardC.png";
import physicalCardDVector from "@card/assets/images/physicalCardD.png";
import physicalCardEVector from "@card/assets/images/physicalCardE.png";
import { Eye } from "lucide-react";

const array = [
  { image: physicalCardAVector, label: "A" },
  { image: physicalCardBVector, label: "B" },
  { image: physicalCardCVector, label: "C" },
  { image: physicalCardDVector, label: "D" },
  { image: physicalCardEVector, label: "E" },
];

interface Props {
  value: string;
  onChange: (v: string) => void;
}

const PhysicalCardSelector = ({ value, onChange }: Props) => {
  const [showModalItem, setShowModalItem] = useState<
    | {
        image: string;
        label: string;
      }
    | undefined
  >();

  const onSubmit = (newValue?: string) => {
    onChange(newValue ?? value);
    setShowModalItem(undefined);
  };

  return (
    <>
      <div className="flex flex-col items-center w-full pb-6">
        <label className="block mb-3 font-semibold text-sm text-[#2D0A48]">
          برای انتخاب , تصویر مورد نظرتان را لمس نمایید
        </label>

        {/* Swiper Section */}
        <div className="w-full gap-4 flex items-center justify-center">
          <Swiper
            slidesPerView={"auto"}
            loop={true}
            className="w-full max-w-3xl "
          >
            {array.map((item) => (
              <SwiperSlide
                key={item.label}
                onClick={() => onChange(item.label)}
                className={`w-[250px] h-[320px] bg-white mx-2 rounded-2xl shadow-lg flex flex-col items-center justify-between p-4 border
                  ${
                    value === item.label
                      ? "border-4 border-[#AA00FF] shadow-2xl"
                      : "border-4 border-transparent"
                  }
                  `}
              >
                <img
                  src={item.image}
                  alt={item.label}
                  className={`w-[200px] h-[300px] object-contain rounded-xl transition-all duration-300 cursor-pointer
    `}
                />

                <p className="text-[#2D0A48] font-semibold">طرح {item.label}</p>
                <Button
                  className="w-full mt-2 border-2 border-[#A780C3] text-[#2D0A48]"
                  variant={value === item.label ? "outline" : "outline"}
                  onClick={() => setShowModalItem(item)}
                >
                  <Eye color="#76558F" />
                  مشاهده
                </Button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Modal Section */}
      <Modal
        title="تصویر نوع کارت"
        size="sm"
        isOpen={!!showModalItem}
        onClose={() => onSubmit()}
        footer={
          <div className="flex items-center justify-end gap-5">
            <Button
              className="px-16"
              variant="outline"
              onClick={() => onSubmit()}
            >
              بستن
            </Button>
            <Button
              className="px-16"
              onClick={() => onSubmit(showModalItem?.label)}
            >
              انتخاب
            </Button>
          </div>
        }
      >
        <div className="py-3 px-5 flex flex-col items-center justify-center">
          <img
            className="w-full h-auto rounded-lg"
            src={showModalItem?.image}
            alt={showModalItem?.label}
          />
        </div>
      </Modal>
    </>
  );
};

export default PhysicalCardSelector;
