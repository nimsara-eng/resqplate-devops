import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // `npm run dev`: send /api requests to the backend running on port 5000
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
