'use client';
import { useState } from 'react';
import { X } from 'lucide-react';
import profile from '../../../../../../public/statics-images/prof_11.jpg';
import check from '../../../assets/tick.png'
import phone from '../../../assets/phonr.png'
import edit from '../../../assets/edit.png'
import cross from '../../../assets/cross.png'

export default function FooterActions() {
  const [isCancelingOpen, setIsCancelingOpen] = useState(false);
  const [isFixingOpen, setIsFixingOpen] = useState(false);
  const [actionResult, setActionResult] = useState<'done' | 'canceled' | null>(null);

  const showResult = (type: 'done' | 'canceled') => {
    setActionResult(type);
    setIsCancelingOpen(false);
    setIsFixingOpen(false);
  };

  return (
    <>
      {actionResult ? (
        <div className="fixed bottom-0 left-0 right-0 z-40">
        <div className="w-full flex justify-center">
          <div className="relative w-[358px] h-[140px] overflow-hidden bg-gradient-to-t from-white to-transparent">
            <div
              className={`absolute flex bottom-0 top-20 inset-0 text-center text-[16px] font-[500] justify-center ${
                actionResult === 'done' ? 'text-green-700' : 'text-red-600'
              }`}
            >
              {actionResult === 'done' ? <img className='w-[20px] h-[20px] ml-2' src={check} alt="" />: <img className='w-[20px] h-[20px] ml-2' src={cross}/>}
              {actionResult === 'done' ? 'انجام شد' : 'توسط شما لغو شد'}
            </div>
          </div>
        </div>
      </div>

      ) : (
        <div className="fixed bottom-1 left-0 right-0 z-40">
          <div className="w-full bg-white grid grid-cols-2 gap-3 px-4 py-2 justify-center">
            <button
              onClick={() => setIsCancelingOpen(true)}
              className="flex w-[171px] h-[48px] border-2 rounded-full items-center justify-center text-[#c73a3a] border-[#c73a3a] bg-[#fcf5f5] text-[16px] font-[500]"
            >
              <img src={cross} width={20} alt="" className='ml-2' />
              لغو نوبت
            </button>

            <button className="flex w-[171px] h-[48px] border-2 rounded-full items-center justify-center text-[#b31cff] text-[16px] font-[500] border-[#b31cff] bg-[#ffffff]">
              <img src={edit} width={20} alt="" className='ml-2' />
              ویرایش نوبت
            </button>

            <button
              onClick={() => setIsFixingOpen(true)}
              className="flex  w-[171px] h-[48px] border-2 rounded-full items-center justify-center text-[#067a57] border-[#067a57] text-[16px] font-[500]"
            >
              <img src={check} width={20} alt="" className='ml-2' />
              انجام شد
            </button>

            <button className="flex w-[171px] h-[48px] border-2 rounded-full items-center justify-center text-white text-[16px] font-[500] border-[#aa00ff] bg-[#aa00ff]">
              <img src={phone} width={20} alt="" className='ml-2' />
              تماس تلفنی
            </button>
          </div>
        </div>
      )}

      {isCancelingOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="w-[358px] h-[468px] bg-white rounded-[32px] p-4 relative">
            <button className="absolute top-3 right-3 w-[44px] h-[44px]">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <X className="text-gray-500" />
              </div>
            </button>

            <h2 className="text-center text-[16px] font-[500] mt-2 mb-4 text-[#7c5d94]">
لغو نوبت            </h2>

            <div className="flex justify-center mb-4">
              <img
                src={profile}
                alt="Person"
                className="w-[172px] h-[172px] rounded-full object-cover"
              />
            </div>

            <p className="text-center leading-[24px] text-[6] font-[500] text-gray-700 mb-6 mt-9">
              آیا از لغو نوبت <span className="font-bold">پریسا آذری</span> مطمئن هستید ؟
            </p>

            <div className="flex flex-col gap-4 justify-center">
              <button
                onClick={() => {
                  setIsCancelingOpen(false);
                  showResult('canceled')
                }}
                className="w-[326px] h-[56px] justify-center items-center flex text-[#c73a3a] bg-[#fcf5f5] rounded-full font-[500] text-[20px] border-2 border-[#c73a3a]"
              >
              <img src={cross} alt="" className='ml-2 w-[20px] h-[20px]' />

                لغو نوبت
              </button>
              <button
                onClick={() => setIsCancelingOpen(false)}
                className="w-[326px] h-[56px] text-[#a780c3] rounded-full font-[500] bg-white border-2 border-[#a780c3] text-[20px]"
              >
                خیر
              </button>
            </div>
          </div>
        </div>
      )}

        {isFixingOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="w-[358px] h-[468px] bg-white rounded-[32px] p-4 relative">
            <button className="absolute top-3 right-3 w-[44px] h-[44px]">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <X className="text-gray-500" />
              </div>
            </button>

            <h2 className="text-center text-[16px] font-[500] mt-2 mb-4 text-[#7c5d94]">
تعیین انجام شدن خدمات</h2>

            <div className="flex justify-center mb-4">
              <img
                src={profile}
                alt="Person"
                className="w-[172px] h-[172px] rounded-full object-cover"
              />
            </div>

            <p className="text-center leading-[24px] text-[6] font-[500] text-gray-700 mb-6 mt-9">
وضعیت به انجام شد تغییر کند ؟     </p>

            <div className="flex flex-col gap-4 justify-center">
               <button
                onClick={() => {
                  setIsFixingOpen(false);
                                    showResult('done')

                }}
                className="w-[326px] h-[56px] text-[#067a57] justify-center items-center border-[#067a57] bg-[#f3f8f7] rounded-full font-[500] text-[20px] border-2 flex"
              >
                <img src={check} alt="" className='w-[20px] h-[20px] ml-2' />

انجام شد              
                </button>
              <button
                onClick={() => setIsFixingOpen(false)}
                className="w-[326px] h-[56px] text-[#a780c3] rounded-full font-[500] bg-white border-2 border-[#a780c3] text-[20px]"
              >
                خیر
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
