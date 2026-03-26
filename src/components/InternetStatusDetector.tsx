import React, { ReactNode, useEffect, useState } from 'react';
import OfflineScreen from './OfflineScreen';
import { Button } from './ui/button';
import { WifiIcon } from 'lucide-react';

interface NetworkStatus {
  isOnline: boolean;
  isSlowConnection: boolean;
  connectionSpeed: number | null;
}
interface InternetStatusDetectorProps {
  children: ReactNode;
}

const InternetStatusDetector: React.FC<InternetStatusDetectorProps> = ({
  children,
}) => {
  const [isSlowWarningVisible, setIsSlowWarningVisible] = useState(true); // State to control visibility
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>({
    isOnline: navigator.onLine,
    isSlowConnection: false,
    connectionSpeed: null,
  });
  const checkConnectionSpeed = async () => {
    try {
      const startTime = performance.now();
      await fetch('https://www.google.com/favicon.ico', {
        mode: 'no-cors',
        cache: 'no-cache',
      });
      const endTime = performance.now();
      const duration = endTime - startTime;
      const isSlowConnection = duration > 1000;
      setNetworkStatus((prev) => ({
        ...prev,
        connectionSpeed: duration,
        isSlowConnection,
      }));
      setIsSlowWarningVisible(isSlowConnection);
    } catch {
      setNetworkStatus((prev) => ({
        ...prev,
        connectionSpeed: null,
        isSlowConnection: true,
      }));
    }
  };
  const updateOnlineStatus = () => {
    setNetworkStatus((prev) => ({
      ...prev,
      isOnline: navigator.onLine,
    }));
    // Check speed whenever online status changes
    if (navigator.onLine) {
      checkConnectionSpeed();
    }
  };
  useEffect(() => {
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    // Initial check
    updateOnlineStatus();
    let intervalId: NodeJS.Timeout;
    if (navigator.onLine) {
      intervalId = setInterval(checkConnectionSpeed, 30000); // Check every 30 seconds
    }
    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  if (!networkStatus.isOnline) return <OfflineScreen />;
  return (
    <>
      {networkStatus.isSlowConnection && isSlowWarningVisible && (
        <div
          className="w-full p-3 text-sm flex items-center justify-center gap-3 fixed top-0 start-0 z-[150] bg-white shadow-2xl"
          data-aos="fade-down"
        >
          <p>
            <WifiIcon className="inline me-1 text-gray-500" />
            سرعت اینترنت شما پایین است و امکان دارد که در عملکرد برنامه اختلال
            ایجاد کند!
          </p>
          <Button size="sm" onClick={() => setIsSlowWarningVisible(false)}>
            متوجه شدم
          </Button>
        </div>
      )}
      {children}
    </>
  );
};

export default InternetStatusDetector;
