import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
export default defineConfig({
    base: './',
    build: { rollupOptions: { input: {
        portfolio: fileURLToPath(new URL('./index.html', import.meta.url)),
        resume: fileURLToPath(new URL('./myResumeCv/index.html', import.meta.url)),
    } } },
});
