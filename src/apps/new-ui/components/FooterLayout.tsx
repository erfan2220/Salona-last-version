import { useLocation } from "react-router-dom";
import NavigationBar from "../../new-ui/components/NavigationBar";

const LayoutWithNavigation = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  const showFooterPaths = [
    "/explore",
    "/appointments/advance",
    "/profile",
    "/purchase-subscription",
    "/report",
  ];
  const shouldShowFooter = showFooterPaths.includes(location.pathname);

  return (
    <>
      {children}
      {shouldShowFooter && <NavigationBar />}
    </>
  );
};

export default LayoutWithNavigation;
