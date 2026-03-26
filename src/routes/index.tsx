import { useRoutes } from "react-router-dom";
import ErrorPage from "@/pages/error";
import Login from "@/pages/login";
import AddAccount from "@/pages/login/add-account";
import Register from "@/pages/register";
import useScrollToTop from "@/hooks/useScrollToTop";
import ROUTES_OBJECT from "./RoutesObject.ts";
import { appointmentRoutesStructure } from "@appointment/routes/structure";
import { cardRoutesStructure } from "@card/routes/structure";
import QuestionsForm from "@/pages/question/index.tsx";

const AllRoutes = () => {
  useScrollToTop();
  return useRoutes([
    {
      path: ROUTES_OBJECT.home,
      element: <Login />,
    },
    {
      path: ROUTES_OBJECT.register,
      element: <Register />,
    },
    {
      path: ROUTES_OBJECT.question,
      element: <QuestionsForm />,
    },
    {
      path: ROUTES_OBJECT.addAccount,
      element: <AddAccount />,
    },
    ...appointmentRoutesStructure,
    ...cardRoutesStructure,
    { path: ROUTES_OBJECT.forbiddenAccess, element: <ErrorPage type="403" /> },
    { path: "*", element: <ErrorPage type="404" /> },
  ]);
};

export default AllRoutes;
