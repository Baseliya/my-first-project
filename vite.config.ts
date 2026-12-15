import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' не потрібен для кореневого домену. Для розміщення у підпапці змініть base (див. README).
export default defineConfig({
  plugins: [react()],
  server: { host: true },
});
