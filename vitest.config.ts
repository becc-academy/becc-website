import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vitest/config';

// Each workspace package runs as its own Vitest project, so imports such as
// `react` resolve from that package's own node_modules.
const packages = [
  'apps/website',
  'apps/learning-management',
  'apps/school-management',
  'packages/shared',
  'packages/ui',
];

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'dist/',
        '**/*.config.*',
        '**/*.test.*',
        '**/*.spec.*',
        '**/types.ts',
        '**/*.d.ts',
      ],
    },
    projects: packages.map((dir) => ({
      plugins: [react()],
      root: path.resolve(__dirname, dir),
      resolve: {
        // Same as the apps' Vite config: one copy of React and the router for shared UI code.
        dedupe: ['react', 'react-dom', 'react-router-dom'],
        alias: {
          '@': path.resolve(__dirname, dir, 'src'),
        },
      },
      test: {
        name: dir,
        globals: true,
        environment: 'jsdom',
        setupFiles: [path.resolve(__dirname, 'vitest.setup.ts')],
        css: false,
        include: ['src/**/*.test.{ts,tsx}'],
      },
    })),
  },
});
