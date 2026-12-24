import { createBrowserRouter, Navigate } from 'react-router';
import { TribeScreen } from '@/features/tribe/TribeScreen';

// One entry per supplied design. Unknown URLs return to the Tribe screen.
export const router = createBrowserRouter(
  [
    { path: '/', element: <TribeScreen /> },
    { path: '*', element: <Navigate to="/" replace /> },
  ],
  { basename: import.meta.env.BASE_URL },
);
