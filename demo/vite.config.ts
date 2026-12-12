import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.DEMO_BASE ?? '/',
  plugins: [tailwindcss()],
  // Two pages: the kit's demo and 寫揮春, a brush on red paper.
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        faichun: fileURLToPath(new URL('./faichun.html', import.meta.url)),
      },
    },
  },
  // 5391 to 5394 belong to 掃街, Taste Quest and the gamifiedUI demo.
  server: { port: 5395, strictPort: true },
  preview: { port: 5395, strictPort: true },
});
