import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Served from https://<user>.github.io/carro/
  base: '/carro/',
  plugins: [react(), tailwindcss()],
})
