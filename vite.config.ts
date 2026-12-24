import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// Set BASE_PATH=/repo-name/ when hosting under a sub-path (e.g. GitHub Pages).
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  base,
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['favicon.png', 'apple-touch-icon.png'],
      manifest: {
        id: base,
        name: 'Tribe',
        short_name: 'Tribe',
        description: 'Find your people, find your tribe',
        lang: 'en',
        start_url: base,
        scope: base,
        display: 'standalone',
        background_color: '#f9f9f9',
        theme_color: '#f9f9f9',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,webp,woff2}'],
        // Baloo 2 is only used for English trivia
        globIgnores: ['**/baloo-2-{devanagari,vietnamese}-*'],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
