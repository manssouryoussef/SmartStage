import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Tailwind CSS v4 se configure via son plugin Vite (pas de tailwind.config.js)
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
