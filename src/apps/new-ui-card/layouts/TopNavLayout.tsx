import { ReactNode } from 'react';
import BackBtn from '@/components/BackBtn';

type Props = {
  children: ReactNode;
};

const TopNavLayout = ({ children }: Props) => {
  return (
    <>
      <nav className="fixed top-0 right-0  flex items-center justify-end z-[99] p-5 transition-all">
        <BackBtn />
      </nav>
      {children}
    </>
  );
};

export default TopNavLayout;
