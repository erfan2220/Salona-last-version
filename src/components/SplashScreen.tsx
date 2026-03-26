import { ReactNode, useEffect, useState } from 'react';
import { BeatLoader } from 'react-spinners';

const SplashScreen = ({ children }: { children: ReactNode }) => {
  // Default value of splash screen is false when we are in development mode
  const [isLoading, setIsLoading] = useState(import.meta.env.MODE !== 'development');
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);
  if (isLoading)
    return (
      <div className="bg-[#AB25C0] h-[100dvh] w-[100dvw] flex flex-col items-center justify-center">
        <img
          src="/logo.png"
          className="w-2/5 max-w-64 mt-auto"
          alt="App Logo"
          data-aos="fade-down"
        />
        <BeatLoader color="white" data-aos="fade-down" data-aos-delay="300" />
        <p className="text-xl lg:text-2xl text-white mt-auto mb-12">Salona</p>
      </div>
    );
  return children;
};

export default SplashScreen;
