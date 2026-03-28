import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@Components': path.resolve(__dirname, 'src/components'),
      '@Pages': path.resolve(__dirname, 'src/pages'),
      '@Hooks': path.resolve(__dirname, 'src/hooks'),
      '@Store': path.resolve(__dirname, 'src/store'),
      '@Api': path.resolve(__dirname, 'src/api'),
      '@Theme': path.resolve(__dirname, 'src/theme'),
      '@Assets': path.resolve(__dirname, 'src/assets'),
      '@Utils': path.resolve(__dirname, 'src/utils'),
      '@Constants': path.resolve(__dirname, 'src/constants'),
      '@Types': path.resolve(__dirname, 'src/types'),
      '@Router': path.resolve(__dirname, 'src/router'),
    },
  },
});
