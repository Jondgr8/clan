import { createBrowserRouter, Navigate, Outlet, ScrollRestoration } from 'react-router';
import { GeneralChatScreen } from '@/features/chat/GeneralChatScreen';
import { ClanScreen } from '@/features/clan/ClanScreen';
import { ClansProvider } from '@/features/clan/ClansProvider';
import { CreateClanScreen } from '@/features/create-clan/CreateClanScreen';
import { JoinTribeScreen } from '@/features/tribe/JoinTribeScreen';
import { TribeHomeScreen } from '@/features/tribe/TribeHomeScreen';
import { TribeScreen } from '@/features/tribe/TribeScreen';
import { TribesProvider } from '@/features/tribe/TribesProvider';
import { TriviaHost } from '@/features/trivia/TriviaHost';

// One entry per supplied design. Unknown URLs return to the Tribe screen.
export const router = createBrowserRouter(
  [
    {
      element: (
        <TribesProvider>
          <ClansProvider>
            <Outlet />
            <ScrollRestoration />
            <TriviaHost />
          </ClansProvider>
        </TribesProvider>
      ),
      children: [
        { path: '/', element: <TribeScreen /> },
        { path: '/join', element: <JoinTribeScreen /> },
        { path: '/tribes/:tribeId', element: <TribeHomeScreen /> },
        { path: '/tribes/:tribeId/chat', element: <GeneralChatScreen /> },
        { path: '/tribes/:tribeId/create', element: <CreateClanScreen /> },
        { path: '/clans/:clanId', element: <ClanScreen /> },
        { path: '/clans/:clanId/about', element: <ClanScreen view="about" /> },
        { path: '/clans/:clanId/chats', element: <ClanScreen view="chats" /> },
        { path: '/clans/:clanId/topics/:itemId', element: <ClanScreen view="topic" /> },
        { path: '/clans/:clanId/streams/:itemId', element: <ClanScreen view="stream" /> },
        { path: '/clans/:clanId/welcome', element: <ClanScreen view="welcome" /> },
        { path: '*', element: <Navigate to="/" replace /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
