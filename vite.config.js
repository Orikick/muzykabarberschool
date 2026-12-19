import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — щоб зібраний сайт працював з будь-якої папки чи піддомену
export default defineConfig({
  plugins: [react()],
  base: './',
});
