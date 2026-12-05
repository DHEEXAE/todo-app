import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `base: './'` keeps asset paths relative, so the same build works both
// locally and when served from a GitHub Pages project URL.
export default defineConfig({
  plugins: [react()],
  base: './',
})
