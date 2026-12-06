import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // `npm run dev`에서는 /api 요청을 배포된 사이트로 보낸다 (로컬에 토큰 불필요).
    // 로컬 함수로 테스트하려면 `npx netlify-cli dev` 사용.
    proxy: {
      '/api': {
        target: process.env.API_PROXY_TARGET || 'https://www.liberzen.com',
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
});
