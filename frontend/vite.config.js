import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true, // Necesario para que el hot-reload funcione en algunos sistemas Docker (especialmente Windows)
    },
    host: '0.0.0.0', // Exponer a la red local
    // strictPort: true,
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://api:4000',
        changeOrigin: true,
        secure: false,
        ws: true
      }
    }
  }
})