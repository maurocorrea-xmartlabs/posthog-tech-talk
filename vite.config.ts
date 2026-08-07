import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/**
 * `base` tiene que coincidir con el subpath donde GitHub Pages sirve el sitio
 * (https://<usuario>.github.io/<repo>/). El workflow de deploy lo inyecta como
 * VITE_BASE_PATH usando el nombre real del repo, así un rename no rompe nada.
 * En dev y preview alcanza con '/'.
 */
export default defineConfig(({ command }) => ({
  base: command === 'build' ? (process.env.VITE_BASE_PATH ?? '/') : '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: true
  }
}));
