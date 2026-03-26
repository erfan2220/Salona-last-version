'use client';
import { X } from 'lucide-react';
import profile from '../../../../../../public/statics-images/prof_11.jpg'
import emoji from '../../../../../../public/statics-images/emoji.jpg'

export default function ProfileCard() {
  return (
      <div className="relative flex items-center justify-start gap-3 w-full pl-5 ltr" dir='ltr'>
        <div className="relative w-[110px] h-[110px]">
          <img
            src={profile}
            alt="profile"
            className="w-[100px] h-[100px] rounded-full"
          />
          <div className="absolute -bottom-1 -right-1 w-10 h-10">
            <img
              src={emoji} 
              alt="emoji"
              width={40}
              height={40}
              className='rounded-full'
            />
          </div>
        </div>

        <div className='flex flex-col items-start gap-1'>
          <p className="text-right font-vazirmatn text-lg text-[#2D0A48] text-[16px] font-[500]">پریسا آذری</p>
          <p className="text-right font-vazirmatn text-lg text-[#2D0A48] text-[16px] font-[500]">۰۹۱۲۱۲۳۴۵۶۷</p>
        </div>

        <button className="absolute top-1 right-5">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
            <X className="text-gray-500" />
          </div>
        </button>
      </div>
  );
}
