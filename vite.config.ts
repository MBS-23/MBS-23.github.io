import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Static SPA — deploys as-is to Vercel / Netlify / GitHub Pages.
// For GitHub Pages under a sub-path, set base: '/<repo-name>/'
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    copyPublicDir:false,
    // Résumé PDFs live in /public and are copied verbatim — never inlined.
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        // Framer Motion changes rarely. Giving it
        // a separate chunk keeps the app bundle small and cacheable.
        manualChunks: {

          motion: ['framer-motion'],
        },
      },
    },
  },
})
