import { defineConfig } from 'vite';
const api = { target: 'http://127.0.0.1:3210', changeOrigin: false };
export default defineConfig({
  base: './',
  build: { chunkSizeWarningLimit: 900 },
  server: { proxy: { '/api': api, '/uploads': api, '/admin': api } }
});
