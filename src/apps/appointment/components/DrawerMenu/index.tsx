import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerHeader } from '@/components/ui/drawer';
import { useGetUserInfo } from '@appointment/services/User';
import { CheckCircleIcon, LogOutIcon, MenuIcon, PlusIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  ClickableMenuItem,
  ExternalLinkMenuItem,
  LinkMenuItem,
} from './SidebarItems';
import { version } from '@package.json';
import { Avatar } from '@/components/ui/avatar';
import { useMenu } from '@appointment/hooks/useMenu';
import { Alert } from '@/components/ui/alert-dialog';
import { Dispatch, SetStateAction } from 'react';
import SocialMediaLink from '@/components/SocialMediaLink';
import { appointmentRoutes } from '@appointment/routes';
import { Link, useNavigate } from 'react-router-dom';
import { useMultiAccounts } from '@appointment/hooks/useMultipleAccounts';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import ROUTES_OBJECT from '@/routes/RoutesObject';

const DrawerMenu = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const navigate = useNavigate();
  const menuItems = useMenu();
  const { multipleAccountsData, switchAccount, logOutAccount } =
    useMultiAccounts();
  const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();
  const logOutHandler = () => {
    Alert.fire({
      text: 'آیا از خروج از حساب کاربری خود اطمینان دارید؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed && userInfo?.current_user?.id) {
        logOutAccount(userInfo.current_user.id);
      }
    });
  };

  return (
    <Drawer
      direction="right"
      open={isOpen}
      onOpenChange={setIsOpen}
      dismissible={false}
    >
      <Button
        variant="ghost"
        className="rounded-full bg-white size-14 flex items-center justify-center border shadow"
        onClick={() => setIsOpen(true)}
      >
        <MenuIcon className="!size-7" />
      </Button>
      <DrawerContent
        className="w-[320px] max-w-[75%] bg-transparent border-0 z-50"
        onOverlayClick={() => setIsOpen(false)}
      >
        <div className="absolute bg-[#EDDDFA] w-full h-full -z-[1] top-0 right-0 opacity-75"></div>
        <DrawerHeader className="flex p-2 items-center justify-start border-b border-gray-300/40">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="switch-account" className="border-0">
              <div className="flex items-center justify-start gap-3">
                <Link to={appointmentRoutes.profile}>
                  <Avatar
                    src={
                      userInfo?.current_user?.profile_picture
                        ? `${import.meta.env.VITE_APP_API_URL}/${
                            userInfo.current_user.profile_picture
                          }`
                        : ''
                    }
                    className="size-14 border-2 border-primary"
                  />
                </Link>
                <AccordionTrigger className="[&>svg]:text-black [&>svg]:size-7">
                  {userInfoLoading ? (
                    <div className="flex-1 flex flex-col gap-2">
                      <Skeleton className="w-3/4 h-6 bg-white/50"></Skeleton>
                      <Skeleton className="w-1/2 h-4 bg-white/50"></Skeleton>
                    </div>
                  ) : (
                    <div className="text-start">
                      <p className="text-lg font-bold text-gray-900 mb-2">
                        {userInfo?.current_user?.name}
                      </p>
                      <p className="text-sm text-gray-700">
                        شناسه مشترک: {userInfo?.current_user?.user_id}
                      </p>
                    </div>
                  )}
                </AccordionTrigger>
              </div>
              <AccordionContent className="p-0">
                <ul className="w-full p-2 rounded-sm flex flex-col items-start gap-1 text-sm">
                  {multipleAccountsData ? (
                    <>
                      {Object.values(multipleAccountsData).map((account) => {
                        if (typeof account === 'number') return;
                        return (
                          <li
                            key={account.id}
                            className="w-full p-2 rounded-md flex items-center gap-3 cursor-pointer hover:bg-primary/20"
                            onClick={() => switchAccount(account.id)}
                          >
                            <div className="relative">
                              <Avatar
                                src={
                                  account.profile_picture
                                    ? `${import.meta.env.VITE_APP_API_URL}/${
                                        account.profile_picture
                                      }`
                                    : ''
                                }
                                className="size-8 border-2 border-primary"
                              />
                              {multipleAccountsData.pointer === account.id && (
                                <CheckCircleIcon className="p-[1px] absolute -bottom-1 -left-1 size-4 bg-primary text-white rounded-full" />
                              )}
                            </div>
                            <div className="flex flex-col items-start">
                              <span>{account.name}</span>
                              <span>{account.phone_number}</span>
                            </div>
                          </li>
                        );
                      })}
                      {Object.keys(multipleAccountsData).length <= 3 && (
                        <li
                          className="w-full p-2 rounded-md flex items-center gap-3 cursor-pointer hover:bg-primary/20"
                          onClick={() => navigate(ROUTES_OBJECT.addAccount)}
                        >
                          <div className="relative">
                            <PlusIcon className="text-gray-600" />
                          </div>
                          <span>افزودن حساب جدید</span>
                        </li>
                      )}
                    </>
                  ) : (
                    <></>
                  )}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </DrawerHeader>
        <div className="w-full flex-1 overflow-auto flex flex-col justify-between items-center">
          <div className="w-full flex flex-col">
            <ul className="list-none space-y-4 py-3 pl-10 border-b border-gray-300/40">
              {menuItems.first.map((item, index) => {
                if ('onClick' in item)
                  return <ClickableMenuItem key={index} {...item} />;
                if ('external_url' in item)
                  return <ExternalLinkMenuItem key={index} {...item} />;
                return <LinkMenuItem key={index} {...item} />;
              })}
            </ul>
            <ul className="list-none space-y-4 py-3 pl-10 border-b border-gray-300/40">
              {menuItems.second.map((item, index) => {
                if ('onClick' in item)
                  return <ClickableMenuItem key={index} {...item} />;
                if ('external_url' in item)
                  return <ExternalLinkMenuItem key={index} {...item} />;
                return <LinkMenuItem key={index} {...item} />;
              })}
            </ul>
          </div>
          <div className="w-full flex flex-col gap-5 py-5">
            <ul className="list-none pl-10">
              <ClickableMenuItem
                title="خروج"
                icon={LogOutIcon}
                onClick={logOutHandler}
              />
            </ul>
            <div className="flex items-center justify-center gap-3 mt-auto">
              <a href="https://mysalona.ir" target="_blank">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full hover:-translate-y-1 transition-all"
                >
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 512 512"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M57.7 193l9.4 16.4c8.3 14.5 21.9 25.2 38 29.8L163 255.7c17.2 4.9 29 20.6 29 38.5v39.9c0 11 6.2 21 16 25.9s16 14.9 16 25.9v39c0 15.6 14.9 26.9 29.9 22.6c16.1-4.6 28.6-17.5 32.7-33.8l2.8-11.2c4.2-16.9 15.2-31.4 30.3-40l8.1-4.6c15-8.5 24.2-24.5 24.2-41.7v-8.3c0-12.7-5.1-24.9-14.1-33.9l-3.9-3.9c-9-9-21.2-14.1-33.9-14.1H257c-11.1 0-22.1-2.9-31.8-8.4l-34.5-19.7c-4.3-2.5-7.6-6.5-9.2-11.2c-3.2-9.6 1.1-20 10.2-24.5l5.9-3c6.6-3.3 14.3-3.9 21.3-1.5l23.2 7.7c8.2 2.7 17.2-.4 21.9-7.5c4.7-7 4.2-16.3-1.2-22.8l-13.6-16.3c-10-12-9.9-29.5 .3-41.3l15.7-18.3c8.8-10.3 10.2-25 3.5-36.7l-2.4-4.2c-3.5-.2-6.9-.3-10.4-.3C163.1 48 84.4 108.9 57.7 193zM464 256c0-36.8-9.6-71.4-26.4-101.5L412 164.8c-15.7 6.3-23.8 23.8-18.5 39.8l16.9 50.7c3.5 10.4 12 18.3 22.6 20.9l29.1 7.3c1.2-9 1.8-18.2 1.8-27.5zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256z"></path>
                  </svg>
                </Button>
              </a>
              <SocialMediaLink platform="instagram" username="mysalona">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full hover:-translate-y-1 transition-all"
                >
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 448 512"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path>
                  </svg>
                </Button>
              </SocialMediaLink>
              <SocialMediaLink platform="telegram" username="mysalona_c">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full hover:-translate-y-1 transition-all"
                >
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 496 512"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm121.8 169.9l-40.7 191.8c-3 13.6-11.1 16.9-22.4 10.5l-62-45.7-29.9 28.8c-3.3 3.3-6.1 6.1-12.5 6.1l4.4-63.1 114.9-103.8c5-4.4-1.1-6.9-7.7-2.5l-142 89.4-61.2-19.1c-13.3-4.2-13.6-13.3 2.8-19.7l239.1-92.2c11.1-4 20.8 2.7 17.2 19.5z"></path>
                  </svg>
                </Button>
              </SocialMediaLink>
            </div>
            <p className="text-sm text-gray-800 text-center">نسخه v{version}</p>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default DrawerMenu;
