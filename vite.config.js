import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // This forces Vite to look at the 'browser' and 'module' versions of Swiper
    mainFields: ['module', 'main', 'browser'],
  },
})