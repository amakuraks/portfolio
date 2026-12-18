import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const page = (p) => resolve(import.meta.dirname, p);

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: page('index.html'),
        dev: page('dev/index.html'),
        devops: page('devops/index.html'),
      },
    },
  },
});
