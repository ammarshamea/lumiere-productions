import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // relative URLs, so the built site works from any folder (GitHub Pages, a sub-path, a static host)
  base: './',
  plugins: [react()],
  // public/assets holds the images; the bundled script and styles go beside them, not among them
  build: { assetsDir: 'static' },
  server: { host: '127.0.0.1', port: 5173, strictPort: true },
});
