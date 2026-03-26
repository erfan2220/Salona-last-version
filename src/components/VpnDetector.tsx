import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { Button } from './ui/button';
import { useState } from 'react';
import { GlobeLockIcon } from 'lucide-react';

const useIPFinder = () =>
  useQuery({
    queryKey: ['IP_DATA'],
    queryFn: async () => {
      const response = await axios.get('https://ipwhois.app/json/');
      return response.data;
    },
    refetchInterval: 120_000,
    staleTime: 120_000,
    retry: 1,
  });

const VpnDetector = () => {
  const [isVisible, setIsVisible] = useState(true); // State to control visibility
  const { data, isLoading, isError } = useIPFinder();
  if (isLoading) return null;
  if (isError || !data || data.country === 'Iran' || !isVisible) return null;
  return (
    <div
      className="w-full p-3 text-sm flex items-center justify-center gap-3 fixed top-0 start-0 z-[150] bg-white shadow-2xl"
      data-aos="fade-down"
    >
      <p>
        <GlobeLockIcon className="inline me-1 text-gray-500" />
        وی‌پی‌ان شما متصل است و امکان دارد که در عملکرد برنامه اختلال ایجاد کند.
      </p>
      <Button size="sm" onClick={() => setIsVisible(false)}>
        متوجه شدم
      </Button>
    </div>
  );
};

export default VpnDetector;
