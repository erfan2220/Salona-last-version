'use client';

import { useEffect, useState } from 'react';
import { HiMiniMicrophone } from 'react-icons/hi2';
import { IoSearch } from "react-icons/io5";
import { cn } from '@/utils/cn';

declare global {
  interface Window {
    webkitSpeechRecognition: SpeechRecognition;
  }
}

type SpeechRecognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onresult: (event: any) => void;
};


export default function Services() {
  const [searchText, setSearchText] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  // const [setListening] = useState(false);
  const [services, setServices] = useState([
    { id: 1, name: 'رنگ مو', selected: false },
    { id: 2, name: 'مانیکور', selected: false },
    { id: 3, name: 'نام خدمات خیلی طولانی که پر شه', selected: false },
    { id: 4, name: 'پدیکور', selected: false },
    { id: 5, name: 'اصلاح ابرو', selected: false },
    { id: 6, name: 'میکرو ابرو', selected: false },
    { id: 5, name: 'شیدینگ لب', selected: false },
  ]);
  const [filteredServices, setFilteredServices] = useState(services);

  useEffect(() => {
    const filtered = services.filter((s) =>
      s.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredServices(filtered);
  }, [searchText, services]);

  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('مرورگر شما از گفتار پشتیبانی نمی‌کند');
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'fa-IR';
    recognition.interimResults = false;

    // recognition.onstart = () => setListening(true);
    // recognition.onend = () => setListening(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchText(transcript);
    };

    recognition.start();
  };

  const toggleServiceSelect = (id: number) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, selected: !s.selected } : s
      )
    );
  };

  const selectedCount = services.filter((s) => s.selected).length;

  return (
    <div className="w-full bg-white rounded-3xl p-4 mt-8">

      <div className="text-right text-[#2d004d] font-vazirmatn font-[500] text-[16px] mr-2 mb-5">
        •&nbsp;&nbsp;خدمات ({selectedCount})
      </div>

        <div className="flex h-[36px] items-center rounded-full pr-3 pl-0 py-2 bg-[#efeff0]">
            <IoSearch className="w-[18px] h-[18px] ml-1" />
            <input
            type="text"
            className="w-full h-[36px] text-right outline-none bg-[#efeff0] text-[#848488] placeholder:text-[#848488]"
            placeholder="جستجو"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            />
            <button onClick={handleVoiceSearch} className="text-xl text-purple-600 ml-2">
            <HiMiniMicrophone color="#848488" />
            </button>
        </div>

      <div className="flex gap-3 overflow-x-auto">
        {filteredServices.map((service) => (
          <button
            key={service.id}
            onClick={() => toggleServiceSelect(service.id)}
            className={cn(
              'min-w-[100px] mt-5 max-w-[100px] h-min rounded-2xl px-2 py-4 text-center font-bold text-sm whitespace-pre-line flex flex-col justify-between items-center transition duration-200',
              service.selected
                ? 'bg-gradient-to-t from-white to-[#f6e8ff] border border-[#d18aff] text-[#3c1953] shadow-[0_0_8px_1px_rgba(209,138,255,0.5)]'
                : 'bg-white border border-[#f6e8ff] text-[#76558F]'
            )}
          >
            <div className="text-3xl mb-3">💅</div>
            <div>{service.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
}