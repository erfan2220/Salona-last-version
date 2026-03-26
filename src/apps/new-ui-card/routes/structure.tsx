import cardRoutes from '.';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { Outlet } from 'react-router-dom';
import Dashboard from '@/apps/new-ui-card/pages/dashboard';
import MainLayout from '@/apps/new-ui-card/layouts/MainLayout';
import MyCards from '@/apps/new-ui-card/pages/my-cards';
import Subscription from '@/apps/new-ui-card/pages/(subscription)';
import Payment from '@/apps/new-ui-card/pages/(subscription)/payment';
import Transactions from '@/apps/new-ui-card/pages/(subscription)/transactions';
import CardConfig from '@/apps/new-ui-card/pages/card-config';
import VerifyPayment from '@/apps/new-ui-card/pages/(subscription)/verify-payment';
import Demo from '@/apps/new-ui-card/pages/demo';
import DemoCard from '@/apps/new-ui-card/pages/demo/[category_cardId]';
import ViewCard from '@/apps/new-ui-card/pages/view-card';

export const cardRoutesStructure = [
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: (
          <MainLayout>
            <Outlet />
          </MainLayout>
        ),
        children: [
          {
            path: cardRoutes.dashboard,
            element: <Dashboard />,
          },
          {
            path: cardRoutes.myCards,
            element: <MyCards />,
          },
          {
            path: cardRoutes.subscription,
            element: <Subscription />,
          },
          {
            path: cardRoutes.payment,
            element: <Payment />,
          },
          {
            path: cardRoutes.payment_productId,
            element: <Payment />,
          },
          {
            path: cardRoutes.card_transactions,
            element: <Transactions />,
          },
          {
            path: cardRoutes.card_config_artist,
            element: <CardConfig />,
          },
          {
            path: cardRoutes.card_config_salon,
            element: <CardConfig />,
          },
          {
            path: cardRoutes.card_config_artist_cardId,
            element: <CardConfig />,
          },
          {
            path: cardRoutes.card_config_salon_cardId,
            element: <CardConfig />,
          },
          {
            path: cardRoutes.cardVerifyPayment,
            element: <VerifyPayment />,
          },
          {
            path: cardRoutes.demo,
            element: <Demo />,
          },
        ],
      },
    ],
  },
  {
    path: cardRoutes.demo_artistCards_cardId,
    element: <DemoCard />,
  },
  {
    path: cardRoutes.demo_salonCards_cardId,
    element: <DemoCard />,
  },
  {
    path: cardRoutes.card_cardId,
    element: <ViewCard />,
  },
  {
    path: cardRoutes.salon_cardId,
    element: <ViewCard />,
  },
];
