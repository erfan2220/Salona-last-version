import { useState } from 'react';
import { SearchIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Props = {
  value: string;
  onChange: (newValue: string) => void;
};

const SearchInExplore = ({ value, onChange }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full bg-white hover:bg-white size-12 flex items-center justify-center border shadow z-20"
        onClick={() => setIsOpen(true)}
      >
        <SearchIcon className="!size-5" />
      </Button>
      <div
        className={`bg-white fixed top-0 right-0 z-[200] w-full p-7 rounded-b-2xl shadow-2xl mx-auto flex flex-col items-center justify-center gap-3 transition-all ${
          !isOpen ? '-translate-y-full' : ''
        }`}
      >
        <p className="text-center">عنوان منو مورد نظر خود را وارد نمایید</p>
        <div className="relative w-full max-w-[400px]">
          <Input
            wrapperClassName="w-full"
            placeholder="اینجا بنویسید ... "
            value={value}
            onChange={({ target }) => onChange(target.value)}
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-[2px] left-1 rounded-full bg-white hover:bg-white size-9 flex items-center justify-center border shadow z-20"
            onClick={() => {
              setIsOpen(false);
              onChange('');
            }}
          >
            <XIcon className="!size-5" />
          </Button>
        </div>
      </div>
    </>
  );
};

export default SearchInExplore;
