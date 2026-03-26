import { Eye } from "lucide-react";
import c1 from "@appointment/assets/images/loyalty-cards/c1.png";
import c2 from "@appointment/assets/images/loyalty-cards/c2.png";
import c3 from "@appointment/assets/images/loyalty-cards/c3.png";
import c4 from "@appointment/assets/images/loyalty-cards/c4.png";
import { useState } from "react";

const items = [
  {
    id: 1,
    name: "اکو",
    image: c1,
  },
  {
    id: 2,
    name: "رادیانس",
    image: c2,
  },
  {
    id: 3,
    name: "ویسپر",
    image: c3,
  },
  {
    id: 4,
    name: "انچنت",
    image: c4,
  },
];

type Props = {
  type: number;
  selectCardType: (cardId: number) => void;
};
const Step1SelectCard = ({ type, selectCardType }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleOpen = (image: string) => {
    setPreviewImage(image);
    setIsOpen(true);
  };

  const handleClose = () => {
    setPreviewImage(null);
    setIsOpen(false);
  };
  // const selectedCard = items.find((card) => card.id === type);
  // if (selectedCard) {
  //   return (
  //     <div className="container mx-auto pb-28 lg:pb-32 pt-10 flex-1 flex flex-col items-center justify-center gap-3">
  //       <p className="font-bold text-xl">تم انتخاب شده:</p>
  //       <div
  //         className="flex flex-col gap-3 h-72 w-36 md:w-52 select-none"
  //         data-aos="fade-center"
  //       >
  //         <div
  //           className="flex-1 bg-gray-200 shadow-lg rounded-lg bg-cover bg-top hover:bg-bottom transition-all duration-500 cursor-pointer border-2 border-primary"
  //           style={{
  //             backgroundImage: `url('${selectedCard.image}')`,
  //           }}
  //         ></div>
  //         <div className="shadow-md border bg-primary text-white text-xl text-center p-3 rounded-tl-2xl rounded-br-2xl">
  //           <CheckCircle2Icon className="bg-white inline text-primary rounded-full me-2" />
  //           {selectedCard.name}
  //         </div>
  //       </div>
  //       <p className="text-lg mt-4">آیا میخواهید تم دیگری را انتخاب نمایید؟</p>
  //       <Button
  //         variant="outline"
  //         className="border-primary text-primary"
  //         onClick={() => selectCardType(0)}
  //       >
  //         <PaletteIcon />
  //         تغییر تم
  //       </Button>
  //     </div>
  //   );
  // }
  return (
    <div className="w-full px-0 sm:px-4 mx-auto mb-10 flex flex-wrap items-center justify-center gap-3">
      {items.map(({ name, id, image }) => {
        const isActive = type === id;
        return (
          <div
            key={id}
            className="flex flex-col gap-3 h-[380px] w-44 md:w-52 select-none"
            onClick={() => selectCardType(id)}
          >
            <div
              className={`flex-1 relative bg-white shadow-lg rounded-lg bg-cover bg-top hover:bg-bottom transition-all duration-500 cursor-pointer border-2 ${
                isActive ? "border-[#AA00FF66] border-[3px]" : ""
              }`}
            >
              <div className="h-[280px]">
                <img
                  src={image}
                  alt="image"
                  className="h-[280px] object-cover"
                />
              </div>
              <div
                className={` bottom-2 bg-white text-base font-semibold right-1/3 text-center p-3 z-30 ${
                  isActive ? " text-[#AA00FF] font-semibold" : ""
                } `}
              >
                {name}
              </div>
              <div
                onClick={(e) => {
                  e.stopPropagation(); // نذاره انتخاب کارت بزنه
                  handleOpen(image);
                }}
                className="mx-4 flex gap-2 items-center justify-center border-2 border-[#A780C3] rounded-full py-2 mb-4"
              >
                <Eye color="#76558F" size={20} />
                <p className="text-[#2D0A48] font-medium text-[14px]">دیدن</p>
              </div>
            </div>
          </div>
        );
      })}

      {isOpen && previewImage && (
        <div
          className="fixed inset-0 z-[1000] w-full h-screen bg-black/50 flex items-center justify-center"
          onClick={handleClose}
        >
          <div
            className="w-[300px] s:w-[350px] max-h-[100vh] p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={previewImage}
              alt="preview"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          <button className="absolute w-[300px] s:w-[350px] mx-auto mt-8 bg-white bottom-4 py-2 border-2 border-[#A780C3] text-lg rounded-full  text-[#A780C3] font-semibold ">
            بستن
          </button>
        </div>
      )}
    </div>
  );
};

export default Step1SelectCard;
