import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // VibeBox serves each project under /{projectname}/ and passes that prefix in
  // as BASE_PATH at build time. Locally it stays "/".
  base: process.env.BASE_PATH || '/',
  server: {
    port: 5173,
    // Send /api straight to the Node server so the browser only ever talks to
    // one origin.
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
