import { useMultiAccounts } from "@appointment/hooks/useMultipleAccounts";
import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoute = () => {
  const { currectAccount } = useMultiAccounts();
  return currectAccount?.authToken ? <Outlet /> : <Navigate to="/" />;
};
