import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// Set BASE_PATH=/repo-name/ when hosting under a sub-path (e.g. GitHub Pages).
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  base,
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    // Small portraits stay files, instead of being written into the code. The welcome screen's
    // pictures are the opposite: it shows for a moment, so they have to be there at once.
    assetsInlineLimit: (file) => (/assets\/(people|clans|posts|gallery)\//.test(file) ? false : /assets\/welcome\//.test(file) || undefined),
    rollupOptions: {
      output: {
        // Demo photos get their own folder, so the service worker can treat them differently
        assetFileNames: ({ originalFileNames }) =>
          /assets\/(people|clans|posts|gallery)\//.test(originalFileNames[0] ?? '') ? 'photos/[name]-[hash][extname]' : 'assets/[name]-[hash][extname]',
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['favicon.svg', 'favicon.png', 'apple-touch-icon.png'],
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
        globPatterns: ['**/*.{js,css,html,png,svg,webp,woff2,pdf}'],
        // Baloo 2 is only used for English trivia
        globIgnores: ['**/baloo-2-{devanagari,vietnamese}-*', 'photos/**'],
        // Photos are kept once seen, instead of all being downloaded on the first visit
        runtimeCaching: [
          {
            urlPattern: /\/photos\/[^/]+\.webp$/,
            handler: 'CacheFirst',
            options: { cacheName: 'photos', expiration: { maxEntries: 600 } },
          },
        ],
        // Documents open as themselves, not as the app
        navigateFallbackDenylist: [/\.pdf$/],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
