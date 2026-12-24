import '@fontsource-variable/baloo-2';
import '@fontsource-variable/plus-jakarta-sans';
import '@/styles/tokens.css';
import '@/styles/global.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/App';
import { clearOldVersions } from '@/lib/storage';

clearOldVersions();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
