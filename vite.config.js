import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages repository path
  base: '/portfolio/',
  server: {
    port: 3000,
    open: true
  }
});
