import { createBrowserRouter, Navigate, Outlet, ScrollRestoration } from 'react-router';
import { JoinTribeScreen } from '@/features/tribe/JoinTribeScreen';
import { TribeScreen } from '@/features/tribe/TribeScreen';
import { TribesProvider } from '@/features/tribe/TribesProvider';

// One entry per supplied design. Unknown URLs return to the Tribe screen.
export const router = createBrowserRouter(
  [
    {
      element: (
        <TribesProvider>
          <Outlet />
          <ScrollRestoration />
        </TribesProvider>
      ),
      children: [
        { path: '/', element: <TribeScreen /> },
        { path: '/join', element: <JoinTribeScreen /> },
        { path: '*', element: <Navigate to="/" replace /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
