import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    chunkSizeWarningLimit: 2500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('components/foundations/FoundationsView') || id.includes('components/foundations/playgrounds')) {
            return 'studio-foundations';
          }
          if (id.includes('foundationsProblems') || id.includes('data/foundations')) {
            return 'curriculum-foundations';
          }
          if (id.includes('dsaProblems')) {
            return 'curriculum-dsa';
          }
          if (id.includes('systemDesignLessons')) {
            return 'curriculum-system-design';
          }
          if (id.includes('aptitudeData')) {
            return 'curriculum-aptitude';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
        },
      },
    },
  },
});

