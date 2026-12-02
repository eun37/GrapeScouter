import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' → 하위 경로(예: GitHub Pages의 /GrapeScouter/)에 배포해도 에셋 경로가 깨지지 않음
export default defineConfig({
  base: './',
  plugins: [react()],
});
