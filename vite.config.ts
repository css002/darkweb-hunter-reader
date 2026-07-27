import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // GitHub Pages serves the site under /darkweb-hunter-reader/.
  // Dev (incl. cloudflare tunnel) stays on root path.
  base: command === 'build' ? '/darkweb-hunter-reader/' : '/',
  json: {
    stringify: true,
  },
  server: {
    host: true,
    allowedHosts: ['.trycloudflare.com'],
  },
}))
