import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/NOVA-Shoe-Accounting/',
  plugins: [react()],
  server: { port: 5173, open: true },
});
