import React from 'react';
import logo from '@/assets/images/logo.png';

type Props = {
  show: boolean;
  loadingText?: string;
};

export const PageLoading: React.FC<Props> = ({
  show,
  loadingText = 'در حال بارگذاری اطلاعات',
}) => {
  if (!show) return <></>;
  return (
    <div className="fixed w-full h-full min-h-screen end-0 top-0 p-3 lg:p-5 bg-white flex items-center justify-center flex-col text-sidebar-foreground z-[999] gap-8">
      <img
        src={logo}
        className="size-1/3 max-w-36 h-auto animate-pulse"
        alt="...."
      />
      <p className="text-xl lg:text-2xl animate-pulse text-center">{loadingText}</p>
    </div>
  );
};
