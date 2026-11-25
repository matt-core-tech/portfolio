import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base path ensures deployment works seamlessly on any GitHub Pages repo path
  base: './',
  server: {
    port: 3000,
    open: true
  }
});
