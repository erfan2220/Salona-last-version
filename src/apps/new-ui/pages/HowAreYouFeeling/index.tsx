import { useState } from "react";
import feelIcon from "../../assets/feelIcon.svg";
import happy from "../../assets/happy.svg";
import sad from "../../assets/sad.svg";
import upset from "../../assets/upset.svg";
import poker from "../../assets/pokerFace.svg";
import smile from "../../assets/smile.svg";
import { useGetFarsiQuotes, useSubmitFeeling } from "../../services/Explore";

const HowAreYouFeeling = () => {
  const [selectedEmoji, setSelectedEmoji] = useState(5);
  const { mutate: submitFeeling } = useSubmitFeeling();
  const { data, isLoading, isError } = useGetFarsiQuotes();

  if (isLoading) {
    return <p>در حال بارگذاری...</p>;
  }

  if (isError || !data) {
    return <p>خطا در دریافت نقل‌قول</p>;
  }

  const author = Object.keys(data)[0];
  const quote = data[author];

  const emojis = [
    { id: 1, src: upset, alt: "upset" },
    { id: 2, src: sad, alt: "sad" },
    { id: 3, src: poker, alt: "poker" },
    { id: 4, src: smile, alt: "smile" },
    { id: 5, src: happy, alt: "happy" },
  ];

  const handleEmojiClick = (emojiId: number) => {
    setSelectedEmoji(emojiId);
    submitFeeling({ feeling: emojiId });
  };

  return (
    <div className="w-full flex flex-col mt-12 items-center justify-center min-h-10">
      <div className="w-full max-w-2xl flex flex-col px-2">
        <div className="w-full flex gap-2 items-center justify-start mb-2">
          <img src={feelIcon} alt="giftCard Icon" className="w-7 h-7" />
          <p className="text-[#76558F] text-xl">حالت چطوره؟</p>
        </div>

        <div className="bg-white shadow-lg flex flex-row justify-around rounded-2xl">
          {emojis.map((emoji) => (
            <button
              key={emoji.id}
              className={`p-3 transition-all ${
                selectedEmoji === emoji.id
                  ? "bg-[#F3E7FD] border-2 border-[#76558F]"
                  : "hover:bg-gray-100"
              }`}
              onClick={() => handleEmojiClick(emoji.id)}
            >
              <img src={emoji.src} alt={emoji.alt} className="w-8 h-8" />
            </button>
          ))}
        </div>

        <div className="mt-6 text-[#2D0A48] text-base">
          <div className="flex items-start">
            <p>{quote}</p>
          </div>
          <div className="flex justify-end mt-3">
            <p>{author}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowAreYouFeeling;
