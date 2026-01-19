import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,  // Expose to network
    allowedHosts: [
      '.pit-1.try.coder.app'  // Allows all subdomains
    ]
  }
})
