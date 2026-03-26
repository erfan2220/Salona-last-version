// import { useEffect, useMemo, useState } from 'react';
import {  useMemo } from 'react';
import BackBtn from '@/components/BackBtn';
// import DrawerMenu from '@appointment/components/DrawerMenu';
import { appointmentRoutes } from '@appointment/routes';
import { Outlet, useLocation, useNavigate, matchPath } from 'react-router-dom';

const discountHashPaths: string[] = [
  appointmentRoutes.groupDiscount,
  appointmentRoutes.sendLoyaltySMS,
];

const TopNavLayout = () => {
  const navigate = useNavigate();
  // const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // useEffect(() => {
  //   setIsOpen(false);
  // }, [location]);

  const destinationHash = useMemo(
    () =>
      discountHashPaths.includes(location.pathname) ||
      location.hash === '#repairs'
        ? '#discountPathSelector'
        : '',
    [location],
  );

  const getBackNavigation = () => {
    // If we are at the explore page, do not show the back button
    if (location.pathname === appointmentRoutes.explore) {
      return null;
    }

    // Handle the music paths
    if (matchPath({ path: appointmentRoutes.musics }, location.pathname)) {
      return appointmentRoutes.playLists;
    }

    // Handle academy paths
    if (matchPath({ path: appointmentRoutes.academyCategory }, location.pathname)) {
      // Split the path into parts
      const parts = location.pathname.split('/').filter(Boolean); // Remove empty strings


      // If there are more than 2 parts, we are deep in a category (e.g., /academy/category/video)
      if (parts.length > 1) {
        // Remove the last segment (subcategory) and return the previous level
        return `/academy/${parts.slice(1, -1).join('/')}`; // Remove last part and join the rest
      }

      // If there are exactly 2 parts (e.g., /academy/category), return to the main academy page
      if (parts.length === 1) {
        return appointmentRoutes.explore;
      }

      // Default to the main academy page
      return appointmentRoutes.academy;
    }

    // Handle support ticket view paths
    if (matchPath({ path: appointmentRoutes.support_tickets_id_view }, location.pathname)) {
      return appointmentRoutes.support_tickets;
    }

    // Default fallback navigation (to explore)
    return appointmentRoutes.explore + destinationHash;
  };

  const backNavigation = getBackNavigation();

  return (
    <>
      <nav className="fixed top-0 w-full flex items-center justify-between z-[99] p-5 transition-all">
        {/*<DrawerMenu isOpen={isOpen} setIsOpen={setIsOpen} />*/}

        {/* Conditionally render the back button */}
        {backNavigation && (
          <BackBtn onClick={() => navigate(backNavigation)} />
        )}
      </nav>
      <Outlet />
    </>
  );
};

export default TopNavLayout;
