type Props = { onCreate: () => void; onClose: () => void; hidden?: boolean };

const BottomActions: React.FC<Props> = ({ onCreate, onClose, hidden }) => {
  if (hidden) return null;
  return (
    <div className="w-full fixed bottom-6 left-1/2 transform -translate-x-1/2 max-w-2xl px-4 z-30 flex gap-4">
      <button onClick={onClose} className="w-36 h-14 rounded-full border-2 border-[#AA00FF] bg-white text-[#2D0A48] text-lg">
        بستن
      </button>
      <button onClick={onCreate} className="flex-1 h-14 rounded-full flex items-center justify-center text-white bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF] text-lg">
        ایجاد فرم نظرسنجی
      </button>
    </div>
  );
};

export default BottomActions;
