import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  root: 'workbench',
  plugins: [tailwindcss(), react()],
  server: {
    port: 5180,
    strictPort: false,
  },
})
