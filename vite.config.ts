import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/emoyeni-lodge",
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
