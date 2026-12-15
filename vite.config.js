import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
    plugins: [laravel({ input: 'resources/js/main.jsx', refresh: true }), tailwind()],
});
