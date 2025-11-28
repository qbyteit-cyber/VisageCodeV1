import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(() => ({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  resolve: {
    alias: {
      // FIX: `__dirname` is not available in an ES module context, which can cause a "Cannot find name" error.
      // Using `path.resolve('.')` reliably resolves to the project root when running Vite.
      '@': path.resolve('.'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vision: ['@mediapipe/tasks-vision'],
          three: ['three'],
        },
      },
    },
  },
}));
