// import BottomNavbar from '@/apps/card/components/BottomNavbar';
import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

const MainLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen">
      {children}
      {/* <BottomNavbar /> */}
    </div>
  );
};

export default MainLayout;
