import { fileURLToPath, URL } from 'node:url';

import react from '@vitejs/plugin-react';
import type { ProxyOptions } from 'vite';
import { defineConfig } from 'vitest/config';

/**
 * Ruta propia hacia la API de Apple: el navegador llama a /itunes/* y el servidor la
 * reenvia a https://itunes.apple.com/*. Evita los errores de CORS sin depender de un
 * proxy de terceros. En produccion la misma regla vive en vercel.json.
 */
const itunesProxy: Record<string, ProxyOptions> = {
  '/itunes': {
    target: 'https://itunes.apple.com',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/itunes/, ''),
  },
};

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Modo desarrollo: assets concatenados pero sin minimizar y con sourcemaps, como pide el enunciado.
  const isDevelopment = mode === 'development';

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
    },
    plugins: [react()],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: { proxy: itunesProxy },
    preview: { proxy: itunesProxy },
    build: {
      outDir: isDevelopment ? 'dist-dev' : 'dist',
      minify: !isDevelopment,
      cssMinify: !isDevelopment,
      sourcemap: isDevelopment,
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      // Nombres de clase sin hash en los tests, para poder consultarlos de forma estable.
      css: { modules: { classNameStrategy: 'non-scoped' } },
      restoreMocks: true,
      coverage: {
        provider: 'v8',
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['src/test/**', 'src/main.tsx', '**/*.d.ts'],
      },
    },
  };
});
