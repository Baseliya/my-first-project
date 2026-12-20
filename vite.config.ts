import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' не потрібен для кореневого домену. Для розміщення у підпапці змініть base (див. README).
// Робоча збірка (`npm run build`) НЕ містить демо-розділів: сторінки CRM, ART ADMIN, оплати й кабінету
// підміняються на «Сторінку не знайдено», їхній код у dist не потрапляє. `npm run build:demo` — зі всім.
export default defineConfig(({ command }) => {
  const demo = command === 'serve' || process.env.VITE_DEMO_SECTIONS === '1';
  return {
    plugins: [react()],
    server: { host: true },
    resolve: demo ? {} : {
      alias: [{ find: /^\.\/pages\/(Cabinet|Payment|Crm|LabGames|Admin)$/, replacement: '/src/pages/NotFound.tsx' }],
    },
  };
});
