import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Окрема збірка демо ART CRM 16: npm run build:crm → dist-crm/ (crm.html перейменовується на index.html).
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'dist-crm', emptyOutDir: true, rollupOptions: { input: 'crm.html' } },
});
