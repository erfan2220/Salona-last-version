import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader, SearchIcon, XIcon } from 'lucide-react';
import { numberInTextOnInputHandler } from '@/utils/fa-to-en-numbers';

const CustomerSearch = ({
  setSearchKey,
  buttonWrapperClassName,
  inputWrapperClassName,
}: {
  setSearchKey: Dispatch<SetStateAction<string>>;
  buttonWrapperClassName?: string;
  inputWrapperClassName?: string;
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [typing, setTyping] = useState(false);
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);
  const handleInputChange = (value: string) => {
    setTyping(true);
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    const timeout = setTimeout(() => {
      setSearchKey(value);
      setTyping(false);
    }, 1000); // 1 second debounce
    debounceTimeout.current = timeout;
  };
  useEffect(() => {
    setTimeout(() => {
      if (showSearchInput && inputRef.current) {
        inputRef.current.focus();
      }
    }, 0);
  }, [showSearchInput]);

  if (!showSearchInput) {
    return (
      <div className={buttonWrapperClassName}>
        <Button onClick={() => setShowSearchInput(true)}>
          جست‌وجو
          <SearchIcon />
        </Button>
      </div>
    );
  }
  return (
    <div className={`relative ${inputWrapperClassName}`}>
      <Input
        ref={inputRef}
        placeholder="جست‌وجوی نام یا شماره همراه..."
        className="bg-[#F5DFFF]"
        // value={searchKey}
        onChange={({ target }) => handleInputChange(target.value)}
        onInput={numberInTextOnInputHandler}
      />
      {typing ? (
        <Button
          size="icon"
          variant="outline"
          className="absolute left-0 top-0.5 rounded-full"
        >
          <Loader className="animate-spin duration-1000" />
        </Button>
      ) : (
        <Button
          size="icon"
          variant="outline"
          className="absolute left-0 top-0.5 rounded-full"
          onClick={() => {
            setShowSearchInput(false);
            setSearchKey('');
          }}
        >
          <XIcon />
        </Button>
      )}
    </div>
  );
};

export default CustomerSearch;
