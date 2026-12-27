import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { bunny } from 'laravel-vite-plugin/fonts';
//import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

export default defineConfig({
    base: './',
    build: {
            chunkSizeWarningLimit: 3000,
            rollupOptions: {
                output: {
                    // Set fixed names for entry files, chunks, and general assets
                    entryFileNames: `assets/[name].[hash].js`,
                    chunkFileNames: `assets/[name]-chunk.[hash].js`,
                    assetFileNames: `assets/[name].[hash].[ext]`,
                }
            }
    },
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
            buildDirectory: process.env.VITE_APP_ENV === 'DEV' ? 'build-dev' : 'build',
            fonts: [
                bunny('Instrument Sans', {
                    weights: [400, 500, 600],
                }),
            ],
        }),
        react(),
        //tailwindcss(),
    ],
    server: {
        cors: true,
        host: '0.0.0.0',
        https: {
            key: readFileSync('./certificates/klussen-domain.com-key.pem'),
            cert: readFileSync('./certificates/klussen-domain.com.pem'),
        },
        allowedHosts: [
            'untrumpeted-charmingly-freddy.ngrok-free.dev',
            'klussen-domain.com',
        ],

        watch: {
            ignored: ['**/storage/framework/views/**'],
        },

        hmr: {
            host: 'klussen-domain.com',
            protocol: 'wss',
            clientPort: 5173,
        },
    },
});
