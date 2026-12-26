import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Clean URLs need an absolute base. Default '/' (domain root); set BASE_PATH for a sub-path,
// e.g. BASE_PATH=/projects/notecraft-ai/ npm run build
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: { chunkSizeWarningLimit: 1500 },
})
