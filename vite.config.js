import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative paths, so the site also works in a subfolder (GitHub Pages)
  base: './',
  plugins: [react()],
  // host: true also opens the site on this PC's local IP
  server: { host: true, port: 5180 },
})
