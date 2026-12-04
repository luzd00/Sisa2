import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const frontendDir = path.resolve(__dirname, 'frontend');
const hasFrontendEnv =
  fs.existsSync(path.join(frontendDir, '.env')) ||
  fs.existsSync(path.join(frontendDir, '.env.local'));

export default defineConfig(() => {
  return {
    root: frontendDir,
    publicDir: path.resolve(frontendDir, 'public'),
    envDir: hasFrontendEnv ? frontendDir : __dirname,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(frontendDir, 'src'),
      },
    },
    build: {
      outDir: path.resolve(__dirname, 'dist'),
      emptyOutDir: true,
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in preview environments via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
