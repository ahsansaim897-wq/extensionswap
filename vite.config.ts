import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      strictPort: true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom'],
            // NOTE: no 'vendor-pdf' chunk on purpose. jspdf/pdfjs-dist used
            // to be split into vendor-pdf, but Vite puts its __vite__preload
            // runtime helper into that chunk and the homepage statically
            // imports the helper — so the whole 893 KB chunk was downloaded
            // on first load even though no PDF code runs until a conversion.
            // Letting jspdf/pdfjs bundle into the lazy converter chunks
            // keeps them off the first load entirely.
            'vendor-convert': ['heic2any', 'utif', 'jszip', 'papaparse', 'js-yaml'],
          },
        },
      },
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'lucide-react',
        'canvas-confetti',
        'jspdf',
        'jszip',
        'papaparse',
        'heic2any',
        'utif',
        'js-yaml',
        'motion',
      ],
    },
  };
});
