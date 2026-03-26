'use client';

import { cn } from '@/utils/cn'

export default function TimeServices() {
  const time = '۱۸:۰۰';
  const date = 'پنجشنبه - ۱۴۰۴/۰۵/۰۲';
  const services = [
    { id: 1, name: 'نام خدمات خیلی طولانی که پر شه', selected: false },
    { id: 2, name: 'مانیکور', selected: true },
    { id: 3, name: 'نام خدمات خیلی طولانی که پر شه', selected: false },
    { id: 4, name: 'مانیکور', selected: false },
  ];

  return (
    <div className="w-[390px] bg-white rounded-3xl p-4 mt-3">
      <div className="bg-[#fcf7ff] rounded-[10px] px-4 py-3 flex justify-between text-[#3c1953] text-[16px] font-[500]">
        <span>{time}</span>
        <span>{date}</span>
      </div>

      <div className="flex gap-3 overflow-x-auto">
        {services.map((service) => (
          <div
            key={service.id}
            className={cn(
              'min-w-[100px] mt-5 max-w-[100px] h-min rounded-2xl px-2 py-4 text-center text-[#3c1953] font-bold text-sm whitespace-pre-line flex flex-col justify-between items-center transition duration-200',
              service.selected
                ? 'bg-gradient-to-t from-white to-[#f6e8ff] border border-[#d18aff] shadow-[0_0_8px_1px_rgba(209,138,255,0.5)]'
                : 'bg-white border border-[#f6e8ff] text-[#76558F]'
            )}
          >
            <div className="text-3xl mb-3">💅</div>
            <div>{service.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
