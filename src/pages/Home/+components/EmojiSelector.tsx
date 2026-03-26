import { useState } from "react";
import emoji1 from '../../../assets/images/emoji1.png'
import emoji2 from '../../../assets/images/emoji2.png'
import emoji3 from '../../../assets/images/emoji3.png'
import emoji4 from '../../../assets/images/emoji4.png'
import emoji5 from '../../../assets/images/emoji5.png'

const emojis = [emoji1, emoji2, emoji3, emoji4, emoji5];
const quote = "سفر هزار کیلومتری با قدم اول شروع می‌شود.";
const author = "لائوتسه";

const EmojiSelector = () => {
  const [selected, setSelected] = useState<number | null>(1);

  return (
    <div className="w-[358px] h-[165px] rounded-2xl overflow-hidden shadow-lg self-center justify-center mr-4 mt-3 mb-4">
      {/* Emoji List */}
      <div className="flex bg-white justify-between rounded-2xl shadow-xl border-gray-300 border-[2px]" dir="ltr">
        {emojis.map((emoji, index) => (
          <button
            key={index}
            onClick={() => setSelected(index)}
            className={`w-[72px] h-[80px] flex items-center justify-center text-2xl transition-all
              ${selected === index ? "bg-purple-100 border border-purple-300" : ""}`}
          >
            <img src={emoji} width={40} alt="" />
          </button>
        ))}
      </div>

      <div className="bg-[#f9f6fb] px-4 py-3 rounded-b-2xl text-right">
        <p className="text-md text-[#2c0048]">{quote}</p>
        <p className="mt-2 text-sm text-[#2c0048] font-medium text-left">{author}</p>
      </div>
    </div>
  );
};

export default EmojiSelector;
