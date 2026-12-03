import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Absolute asset paths: pages live at nested URLs (/work/<id>), and the
  // site is served from the domain root.
  base: '/',
})
