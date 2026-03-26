'use client';

export default function CustomerStats() {

  return (
    <div className="w-[390px] bg-white p-4 space-y-4 rounded-xl">
      <div className="text-right text-[#2d004d] font-vazirmatn font-[600] text-[13px] mr-2 mb-5">•&nbsp;&nbsp;آمار مشتری</div>
      <div className="grid grid-cols-2 gap-3">
        <button
            className="flex w-[175px] h-[48px] flex-col items-center justify-center py-6 rounded-full text-[#d25f5f] text-[14px] font-[500] bg-[#fcf5f5]"
          >
            <p>۲ لغو نوبت</p>
        </button>
        <button
            className="flex w-[175px] h-[48px] flex-col items-center justify-center py-6 rounded-full text-[#8f6c1a] text-[14px] font-[500] bg-[#f9f8f4]"
          >
            <p>۶ نوبت</p>
        </button>
        <button
            className="flex w-[175px] h-[48px] flex-col items-center justify-center py-6 rounded-full text-[#067a57] text-[14px] font-[500] bg-[#f3f8f7]"
          >
            <p>۴ حضور</p>
        </button>
        <button
            className="flex w-[175px] h-[48px] flex-col items-center justify-center py-6 rounded-full text-[#626262] text-[14px] font-[500] bg-[#f5f5f5]"
          >
            <p>۱ درخواست</p>
        </button>
      </div>
    </div>
  );
}
