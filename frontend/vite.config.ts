/// <reference types="vitest/config" />
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import svgr from 'vite-plugin-svgr';

// https://vite.dev/config/
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
const dirname =
    typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, dirname, '');
    /** Куда проксировать `/api` (NestJS и т.п.). */
    const apiProxyTarget = (env.VITE_PROXY_API || 'http://127.0.0.1:3000').replace(/\/$/, '');
    /** Статика `/storage/hls` отдаёт Nest (или переопределите VITE_PROXY_STORAGE). */
    const storageProxyTarget = (env.VITE_PROXY_STORAGE || 'http://127.0.0.1:3000').replace(
        /\/$/,
        '',
    );

    return {
    plugins: [react(), svgr()],
    resolve: {
        alias: {
            // Компоненты
            '@components': resolve(__dirname, 'src/react/components'),
            // Хуки
            '@hooks': resolve(__dirname, 'src/react/hooks'),
            // Сервисы
            '@services': resolve(__dirname, 'src/react/services'),
            // Контексты
            '@stores': resolve(__dirname, 'src/react/stores'),
            // Хелперы
            '@helpers': resolve(__dirname, 'src/react/helpers'),
            // Стили
            '@styles': resolve(__dirname, 'src/styles'),
            // Ассеты
            '@assets': resolve(__dirname, 'src/assets'),
            // Общие алиасы
            '@': resolve(__dirname, 'src'),
            '@react': resolve(__dirname, 'src/react'),
            '@app': resolve(__dirname, 'src/react/app'),
            '@routes': resolve(__dirname, 'src/react/app/routes'),
        },
    },
    server: {
        host: '0.0.0.0',
        port: 5173,
        watch: {
            usePolling: true,
        },
        // `/api` — на Nest (или другой backend); тот же origin, что у Vite → httpOnly refresh-cookie.
        // `/storage` — на API-сервер (Nest отдаёт `/storage/hls` как static).
        proxy: {
            '/api': {
                target: apiProxyTarget,
                changeOrigin: true,
            },
            '/storage': {
                target: storageProxyTarget,
                changeOrigin: true,
            },
        },
    },
    test: {
        projects: [
            {
                extends: true,
                plugins: [
                    // The plugin will run tests for the stories defined in your Storybook config
                    // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
                    storybookTest({
                        configDir: path.join(dirname, '.storybook'),
                    }),
                ],
                test: {
                    name: 'storybook',
                    browser: {
                        enabled: true,
                        headless: true,
                        provider: 'playwright',
                        instances: [
                            {
                                browser: 'chromium',
                            },
                        ],
                    },
                    setupFiles: ['.storybook/vitest.setup.ts'],
                },
            },
        ],
    },
    };
});
