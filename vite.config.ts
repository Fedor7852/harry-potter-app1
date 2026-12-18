import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // относительные пути, чтобы сборка работала на GitHub Pages из подпапки
  base: './',
  plugins: [react()],
})
