import { ReactNode, useState } from 'react';
import { Drawer, DrawerContent } from '@/components/ui/drawer';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';
import { LockIcon } from 'lucide-react';

interface CardComponentProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  index: number;
  label: string;
  icon: ReactNode;
  counter?: number;
  isBold?: boolean;
  tooltip?: string;
  isLock?: boolean;
}
const CardComponent = ({
  label,
  icon,
  counter,
  tooltip,
  isBold,
  isLock,
  index,
  ...otherProps
}: CardComponentProps) => {
  return (
    <button
      className="flex flex-col items-center gap-2 size-full text-center cursor-pointer p-2 active:scale-95 transition-all"
      data-aos="fade-up"
      data-aos-delay={100 * index}
      data-aos-offset="-200"
      {...otherProps}
    >
      <div
        className={cn(
          'relative bg-gray-100 rounded-3xl size-20 flex items-center text-slate-800',
          'justify-center border border-primary/10',
          isBold && 'outline outline-primary/50 bg-primary/15 pulse-animation',
        )}
      >
        {!!counter && (
          <div className="absolute size-7 -top-2 -left-2 rounded-full bg-primary text-white shadow-md flex flex-col items-center justify-center animate-pulse">
            {counter}
          </div>
        )}
        {tooltip && (
          <div className="absolute w-10 h-5 text-xs -top-2 -right-2 rounded-2xl bg-primary text-white shadow-md flex flex-col items-center justify-center">
            {tooltip}
          </div>
        )}
        {isLock && (
          <div className="absolute size-7 -top-2 -left-2 rounded-full bg-primary text-white shadow-md flex flex-col items-center justify-center z-[1]">
            <LockIcon className="size-4" />
          </div>
        )}
        <div className={isLock ? 'grayscale' : ''}>{icon}</div>
      </div>
      <p className="mt-0.5 text-[0.93rem] leading-6 text-gray-700">{label}</p>
    </button>
  );
};

interface ExploreCardProps extends CardComponentProps {
  link?: string;
  lockedLink?: string;
  drawerItems?: Array<{
    link: string;
    icon: ReactNode;
    label: string;
    isLock?: boolean;
    lockedLink?: string;
  }>;
}
const ExploreCard = ({
  drawerItems,
  link,
  lockedLink,
  ...otherProps
}: ExploreCardProps) => {
  const navigate = useNavigate();
  const [isPathSelectorDrawerOpen, setIsPathSelectorDrawerOpen] =
    useState(false);
  if (drawerItems)
    return (
      <Drawer
        direction="bottom"
        open={isPathSelectorDrawerOpen}
        onOpenChange={setIsPathSelectorDrawerOpen}
        dismissible={false}
      >
        <CardComponent
          {...otherProps}
          onClick={() => {
            if (otherProps.isLock) navigate(lockedLink || '');
            else setIsPathSelectorDrawerOpen(true);
          }}
        />
        <DrawerContent
          className="z-50"
          onOverlayClick={() => setIsPathSelectorDrawerOpen(false)}
        >
          <div className="w-full px-3 mx-auto flex flex-col items-center justify-center gap-5 my-10">
            <p className="text-lg font-semibold text-center mb-8">
              بخش مورد نظر خود را انتخاب نمایید
            </p>
            <div className="w-full grid grid-cols-2 max-w-xl gap-x-3 xs:gap-x-4 gap-y-9">
              {drawerItems.map((drawerItem, index) => (
                <Link
                  key={index}
                  className="relative"
                  to={
                    (drawerItem.isLock
                      ? drawerItem.lockedLink
                      : drawerItem.link) ?? ''
                  }
                >
                  {drawerItem.isLock && (
                    <div className="absolute size-8 -top-2 -left-2 rounded-full bg-primary text-white shadow-md flex flex-col items-center justify-center z-[1]">
                      <LockIcon className="size-5" />
                    </div>
                  )}
                  <Button
                    variant="outline"
                    className={`relative w-full h-full flex-col justify-center bg-[#F2D5FF] hover:bg-[#F2D5FF] transition-all text-gray-800 rounded-2xl ${
                      drawerItem.isLock ? 'grayscale' : 'hover:scale-95'
                    }`}
                    disabled={drawerItem.isLock}
                  >
                    <div className="relative -mt-8 bg-white rounded-full size-[70px] xs:size-[75px] md:size-[80px] lg:size-[85px] p-2 after:content-[''] after:absolute after:size-3 after:bg-white after:top-[22px] after:-left-[10px] before:content-[''] before:absolute before:size-3 before:bg-white before:top-[22px] before:-right-[10px]">
                      <div className="absolute size-4 bg-[#F2D5FF] top-[23px] -left-[16px] rounded-tr-xl z-[1]"></div>
                      <div className="absolute size-4 bg-[#F2D5FF] top-[23px] -right-[16px] rounded-tl-xl z-[1]"></div>
                      <div className="size-full rounded-full bg-primary/20 flex items-center justify-center">
                        {drawerItem.icon}
                      </div>
                    </div>
                    <p className="text-base lg:text-lg whitespace-normal mt-2">
                      {drawerItem.label}
                    </p>
                  </Button>
                </Link>
              ))}
            </div>
            {/* {drawerItems.map((drawerItem, index) => (
              <Link key={index} to={drawerItem.link}>
                <Button
                  variant="outline"
                  className="justify-between bg-primary/15 hover:bg-primary/20 text-gray-800 w-[300px] h-24"
                >
                  {drawerItem.icon}
                  <p className="text-base">{drawerItem.label}</p>
                </Button>
              </Link>
            ))} */}
          </div>
        </DrawerContent>
      </Drawer>
    );
  return (
    <CardComponent
      {...otherProps}
      onClick={() => {
        if (otherProps.isLock) navigate(lockedLink || '');
        else navigate(link || '');
      }}
    />
  );
};

export default ExploreCard;
