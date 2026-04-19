import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
// Lock root/cache to this folder so resolution does not walk up to the Rails app `node_modules`
// (which breaks @vitejs/plugin-react when Vite writes config bundles under ../node_modules).
export default defineConfig({
  root: __dirname,
  cacheDir: resolve(__dirname, 'node_modules/.vite'),
  plugins: [react(), tailwindcss()],
  server: {
    // Rails runs on 8080 in this project; only proxy API paths (never '/' or Vite cannot serve the app).
    proxy: {
      '/users': { target: 'http://127.0.0.1:8080', changeOrigin: true },
      '/api': { target: 'http://127.0.0.1:8080', changeOrigin: true },
    },
  },
})
