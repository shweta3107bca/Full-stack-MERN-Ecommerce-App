import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// http://vitejs.dev
export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173 // Aapka frontend isi local host per run hoga
    }
});

