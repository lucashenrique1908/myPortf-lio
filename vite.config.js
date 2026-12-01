import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/myPortf-lio/',
  optimizeDeps: {
    include: ['firebase/app', 'firebase/app-check', 'firebase/firestore/lite'],
  },
})
