import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/LA-Driving-School/',
  // three.js is loaded on demand, after the first paint, so its size does not hold up the page.
  build: { target: 'es2022', chunkSizeWarningLimit: 800 },
})
