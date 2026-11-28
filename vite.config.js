import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// base를 상대 경로로 두면 GitHub Pages의 어떤 저장소 이름에서도 열린다.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173 },
});
