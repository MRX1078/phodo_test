import { ErrorPage } from '@pages/404/Page';
import { AppLayout } from '../layouts';
import { createBrowserRouter, Navigate } from 'react-router';
import { HomePage } from '@pages/home';
import { CartPage } from '@pages/cart';
export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/home" /> },
      {
        path: 'home',
        element: <HomePage />,
      },
      {
        path: 'cart',
        element: <CartPage />,
      },
    ],
  },
  {
    path: '*',
    element: <ErrorPage />,
  },
]);
