import path from 'node:path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Vitest config: extends Vite config so React, TS, and Tailwind all work
// inside tests without extra Babel/loader wiring.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    // Listen on all interfaces so phones/other devices on the LAN can reach the dev server.
    host: true,
    port: 5173,
    // Proxy API calls to the backend so the browser only ever talks to Vite
    // (avoids hardcoding a LAN IP and sidesteps CORS entirely).
    proxy: {
      '/api': {
        target: 'http://localhost:3005',
        changeOrigin: true,
        // Present an origin the backend's CORS allow-list accepts, so POSTs
        // from the LAN/phone aren't rejected (the browser sends Origin on POST).
        headers: { origin: 'http://localhost:5173' },
      },
    },
  },
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
});
