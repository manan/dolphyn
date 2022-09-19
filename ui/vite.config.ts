import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import eslint from 'vite-plugin-eslint';
// import viteCompression from 'vite-plugin-compression';

import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
// https://stackoverflow.com/questions/68595151/unable-to-dockerize-vite-react-typescript-project
export default defineConfig({
  // plugins: [eslint(), vue(), viteCompression()],
  plugins: [eslint(), vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 8080,
  },
});
