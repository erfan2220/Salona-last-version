import { ReactNode, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { IdCardIcon, LayoutDashboardIcon, WalletIcon } from 'lucide-react';
import indicator from '@card/assets/images/indicator.png';
import cardRoutes from '@card/routes';

const LinkMenuItem = ({
  url,
  children,
}: {
  url: string;
  children: ReactNode;
}) => {
  const { pathname, search } = useLocation();
  const hrefWithoutQueryString = url.split('?')[0];
  const pathnameSearch = pathname + search;
  const escapedPath = hrefWithoutQueryString.replace(
    /[-/\\^$.*+?()[\]{}|]/g,
    '\\$&',
  );
  const isActive = useMemo(() => {
    const regex = new RegExp(`^${escapedPath}(\\/.*)?(\\?.*)?$`);
    return regex.test(pathnameSearch);
  }, [pathnameSearch, url]);
  return (
    <Link
      to={url}
      className={cn(
        'flex-1 size-full group relative grid place-items-center z-[4]',
        isActive
          ? '[&>svg]:-translate-y-8 [&>span]:opacity-100'
          : 'lg:[&>svg]:hover:-translate-y-4',
      )}
    >
      {isActive && (
        <img
          src={indicator}
          className="absolute top-0 w-auto h-16 -translate-y-8 z-[1]"
        />
      )}
      {children}
    </Link>
  );
};

const BottomNavbar = () => {
  return (
    <div className="fixed w-full bottom-0 py-5 start-0 flex items-center justify-center z-50">
      <nav className="relative w-[95%] xs:w-[90%] h-16 max-w-3xl bg-primary text-white rounded-2xl flex gap-1 items-center justify-around px-2 md:px-10">
        <LinkMenuItem url={cardRoutes.subscription}>
          <WalletIcon className="absolute bottom-4 z-[2] size-7 transition-all" />
          <span className="z-[3] opacity-0 lg:group-hover:opacity-100 transition-all whitespace-nowrap mt-7">
            اشتراک
          </span>
        </LinkMenuItem>
        <LinkMenuItem url={cardRoutes.dashboard}>
          <LayoutDashboardIcon className="absolute bottom-4 z-[2] size-7 transition-all" />
          <span className="z-[3] opacity-0 lg:group-hover:opacity-100 transition-all whitespace-nowrap mt-7">
            داشبورد
          </span>
        </LinkMenuItem>
        <LinkMenuItem url={cardRoutes.myCards}>
          <IdCardIcon className="absolute bottom-4 z-[2] size-7 transition-all" />
          <span className="z-[3] opacity-0 lg:group-hover:opacity-100 transition-all whitespace-nowrap mt-7">
            کارت های من
          </span>
        </LinkMenuItem>
      </nav>
    </div>
  );
};

export default BottomNavbar;
