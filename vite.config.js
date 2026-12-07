import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps the built files working from any folder, including opening
// dist/index.html straight from disk.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsInlineLimit: 100000000, cssCodeSplit: false }
})
