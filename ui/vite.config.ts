import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import eslint from 'vite-plugin-eslint';
import viteCompression from 'vite-plugin-compression';

const path = require('path');

// https://vitejs.dev/config/
// https://stackoverflow.com/questions/68595151/unable-to-dockerize-vite-react-typescript-project
export default defineConfig({
  plugins: [eslint(), vue(), viteCompression()],
  resolve: {
    // alias: {
    //   "@": path.resolve(__dirname, "./src"),
    // },
    alias: [{
      find: '@', replacement: path.resolve(__dirname, 'src'),
    }],
  },
  server: {
    host: '0.0.0.0',
    port: 8080,
  },
});
