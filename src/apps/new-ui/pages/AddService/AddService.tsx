import React, { useState } from "react";
import editIcon from "../../assets/EditCTA.svg";
import EmojiPicker, {
  EmojiClickData,
  EmojiStyle,
  Emoji,
} from "emoji-picker-react";

interface Props {
  onclick: () => void;
}

const AddService: React.FC<Props> = ({ onclick }) => {
  const [addServiceTitle, setAddServiceTitle] = useState("");
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState<string>("");
  const btnEnable = addServiceTitle !== "" && selectedEmoji !== "";

  return (
    <div>
      <div className="flex flex-col items-center justify-center">
        <p className="text-[#76558F] text-base text-center mt-4">
          افزودن خدمات
        </p>

        {/* =======add/change emoji========= */}
        {selectedEmoji ? (
          <div className="w-full my-8 flex flex-col items-center justify-center text-center gap-4">
            <div className="w-24 h-24 text-6xl flex items-center justify-center">
              {selectedEmoji && (
                <Emoji
                  unified={selectedEmoji}
                  emojiStyle={EmojiStyle.APPLE}
                  size={72}
                />
              )}
            </div>
            <div
              onClick={() => setIsEmojiPickerOpen(true)}
              className="w-[160px] h-10 text-[#000000E5] text-sm font-semibold rounded-full cursor-pointer border-2 border-[#A780C3] flex gap-2 items-center justify-center text-center"
            >
              <img src={editIcon} alt="editIcon" />
              <p>تغییر تصویر</p>
            </div>
          </div>
        ) : (
          <div
            onClick={() => setIsEmojiPickerOpen(true)}
            className="my-16 w-[160px] h-10 text-[#000000E5] text-sm font-semibold rounded-full cursor-pointer border-2 border-[#A780C3] flex gap-2 items-center justify-center text-center"
          >
            <p className="text-[#AA00FF] text-2xl">+</p>
            <p>افزودن ایموجی</p>
          </div>
        )}

        {/* ========= */}
        <div className="w-full">
          <input
            type="text"
            value={addServiceTitle}
            onChange={(e) => setAddServiceTitle(e.target.value)}
            placeholder="عنوان خدمت"
            className="text-[#999999] border-2 border-[#999999] w-full py-3 px-3 rounded-full"
          />
        </div>

        {/* ========buttons========= */}
        <div className="w-full flex gap-2 mt-8">
          <button
            onClick={onclick}
            className="w-1/3 py-3 rounded-full  border-2 border-[#76558F] bg-white text-[#76558F] text-base font-semibold"
          >
            بستن
          </button>
          <button
            disabled={!btnEnable}
            className={`w-2/3 py-3 rounded-full  text-white font-bold  text-base ${
              btnEnable
                ? "bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] "
                : "bg-[#e9d0f4]"
            }`}
          >
            ذخیره
          </button>
        </div>

        {isEmojiPickerOpen && (
          <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
            <div className="relative bg-white w-[95%] max-w-lg max-h-[600px] rounded-2xl p-4 overflow-y-auto">
              <div
                onClick={() => setIsEmojiPickerOpen(false)}
                className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
              >
                X
              </div>
              <div className="flex flex-col items-center justify-center">
                <h4>ایموجی خود را انتخاب کنید</h4>
                <div className="mt-12">
                  <EmojiPicker
                    emojiStyle={EmojiStyle.APPLE}
                    onEmojiClick={(emojiObject: EmojiClickData) => {
                      setSelectedEmoji(emojiObject.unified);
                      setIsEmojiPickerOpen(false);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddService;

// import React, { useState } from "react";
// import editIcon from "../../assets/EditCTA.svg";
// import data from "@emoji-mart/data";
// import Picker from "@emoji-mart/react";
// import EmojiPicker from "emoji-picker-react";
// import { EmojiStyle } from 'emoji-picker-react';

// interface Props {
//   onclick: () => void;
// }

// interface EmojiData {
//   native: string;
//   unified: string;
//   names: string[];
// }

// const AddService: React.FC<Props> = ({ onclick }) => {
//   const [addServiceTitle, setAddServiceTitle] = useState("");
//   const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
//   const [selectedEmoji, setSelectedEmoji] = useState<string>("");
//   const btnEnable = addServiceTitle !== "" && selectedEmoji !== "";

//   return (
//     <div>
//       <div className="flex flex-col items-center justify-center">
//         <p className="text-[#76558F] text-base text-center mt-4">
//           افزودن خدمات
//         </p>

//         {/* =======add/change emoji========= */}
//         {selectedEmoji ? (
//           <div className="w-full my-8 flex flex-col items-center justify-center text-center gap-4">
//             <div className="w-24 h-24 text-6xl flex items-center justify-center">
//               {selectedEmoji}
//             </div>
//             <div
//               onClick={() => setIsEmojiPickerOpen(true)}
//               className="w-[160px] h-10 text-[#000000E5] text-sm font-semibold rounded-full cursor-pointer border-2 border-[#A780C3] flex gap-2 items-center justify-center text-center"
//             >
//               <img src={editIcon} alt="editIcon" />
//               <p>تغییر تصویر</p>
//             </div>
//           </div>
//         ) : (
//           <div
//             onClick={() => setIsEmojiPickerOpen(true)}
//             className="my-16 w-[160px] h-10 text-[#000000E5] text-sm font-semibold rounded-full cursor-pointer border-2 border-[#A780C3] flex gap-2 items-center justify-center text-center"
//           >
//             <p className="text-[#AA00FF] text-2xl">+</p>
//             <p>افزودن ایموجی</p>
//           </div>
//         )}

//         {/* ========= */}
//         <div className="w-full">
//           <input
//             type="text"
//             value={addServiceTitle}
//             onChange={(e) => setAddServiceTitle(e.target.value)}
//             placeholder="عنوان دسته‌بندی"
//             className="text-[#999999] border-2 border-[#999999] w-full py-3 px-3 rounded-full"
//           />
//         </div>

//         {/* ========buttons========= */}
//         <div className="w-full flex gap-2 mt-8">
//           <button
//             onClick={onclick}
//             className="w-1/3 py-3 rounded-full  border-2 border-[#76558F] bg-white text-[#76558F] text-base font-semibold"
//           >
//             بستن
//           </button>
//           <button
//             disabled={!btnEnable}
//             className={`w-2/3 py-3 rounded-full  text-white font-bold  text-base ${
//               btnEnable
//                 ? "bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] "
//                 : "bg-[#e9d0f4]"
//             }`}
//           >
//             ذخیره
//           </button>
//         </div>

//         {isEmojiPickerOpen && (
//           <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
//             <div className="relative bg-white w-[95%] max-w-lg max-h-[600px] rounded-2xl p-4 overflow-y-auto">
//               <div
//                 onClick={() => setIsEmojiPickerOpen(false)}
//                 className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
//               >
//                 X
//               </div>
//               <div className="flex flex-col items-center justify-center">
//                 <h4>ایموجی خود را انتخاب کنید</h4>
//                 <div className="mt-12">
//                   {/* <Picker
//                     data={data}
//                     set="Apple"
//                     onEmojiSelect={(emoji: EmojiData) => {
//                       setSelectedEmoji(emoji.native);
//                       setIsEmojiPickerOpen(false);
//                     }}
//                   /> */}
//                   <EmojiPicker
//                   EmojiStyle=
//                     onEmojiClick={(emoji) => {
//                       setSelectedEmoji(emoji);
//                       setIsEmojiPickerOpen(false);
//                     }}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AddService;
