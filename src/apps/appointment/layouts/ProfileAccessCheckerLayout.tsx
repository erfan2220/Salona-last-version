import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useGetUserInfo } from "../services/User";
import ROUTES_OBJECT from "@/routes/RoutesObject";
import { AbilityActionEnum } from "../utils/enums";
import { appointmentRoutes } from "../routes";
import { PageLoading } from "@/components/PageLoading";
import { matchPath } from "react-router-dom";

const routesAccesses: Record<string, AbilityActionEnum> = {
  [appointmentRoutes.sendLoyaltySMS]: AbilityActionEnum.LOYALTY_SERVICE,
  [appointmentRoutes.loyaltyCards]: AbilityActionEnum.LOYALTY_SERVICE,
  [appointmentRoutes.loyaltyCards_config]: AbilityActionEnum.LOYALTY_SERVICE,
  [appointmentRoutes.loyaltyCards_update_id]: AbilityActionEnum.LOYALTY_SERVICE,
  [appointmentRoutes.shareGiftCards]: AbilityActionEnum.LOYALTY_SERVICE,
  //==========================================================================
  [appointmentRoutes.surveyForms]: AbilityActionEnum.SURVEY_SERVICE,
  [appointmentRoutes.surveyForms_config]: AbilityActionEnum.SURVEY_SERVICE,
  //==========================================================================
  [appointmentRoutes.accounting]: AbilityActionEnum.ACCOUNTANT_SERVICE,
  [appointmentRoutes.accounting_income_config]:
    AbilityActionEnum.ACCOUNTANT_SERVICE,
  [appointmentRoutes.accounting_expense_config]:
    AbilityActionEnum.ACCOUNTANT_SERVICE,
  [appointmentRoutes.accounting_income_config_id]:
    AbilityActionEnum.ACCOUNTANT_SERVICE,
  [appointmentRoutes.accounting_expense_config_id]:
    AbilityActionEnum.ACCOUNTANT_SERVICE,
};
const getRouteAccessEnum = (pathname: string) => {
  // check exact matches
  if (routesAccesses[pathname]) {
    return routesAccesses[pathname];
  }
  // check dynamic routes
  for (const [routePattern, accessEnum] of Object.entries(routesAccesses)) {
    if (matchPath(routePattern, pathname)) {
      return accessEnum;
    }
  }
  return undefined;
};
const ProfileAccessCheckerLayout = () => {
  const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();
  const { pathname } = useLocation();

  if (userInfoLoading) {
    return (
      <PageLoading
        show={true}
        loadingText="در حال بررسی دسترسی‌های حساب کاربری"
      />
    );
  }
  const routeAccessEnum = getRouteAccessEnum(pathname);
  const hasAccess = routeAccessEnum
    ? userInfo?.userAccesses[routeAccessEnum]
    : false;
  return hasAccess ? (
    <Outlet />
  ) : (
    <Navigate to={ROUTES_OBJECT.forbiddenAccess} />
  );
};
export default ProfileAccessCheckerLayout;
