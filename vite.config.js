import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Source entry lives in src/index.html so root index.html + assets/ on main can serve GitHub Pages directly.
export default defineConfig({
  root: 'src',
  plugins: [react()],
  base: './',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    assetsInlineLimit: 0,
  },
});
