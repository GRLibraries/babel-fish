import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  // Dev server runs at /; the build and `npm run preview` use the GitHub Pages path
  base: command === 'serve' && !isPreview ? '/' : '/babel-fish/',
  server: {
    port: 3000,
    strictPort: false, // If port 3000 is in use, try the next available port
    open: false,
    host: true // Allow access from network
  },
  build: {
    outDir: 'build',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom']
        }
      }
    }
  },
  define: {
    global: 'globalThis'
  }
})) 