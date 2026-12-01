import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Classic (non-module) script: dist/assets/builder.js defines window.wpvfbBuilder when it runs and renders the
// builder on DOMContentLoaded, so add-on scripts enqueued after it can register their extensions first.
export default defineConfig({
  plugins: [react()],
  build: {
    // Modern syntax: no helper functions emitted outside the IIFE (they would be globals shared with add-on bundles).
    target: 'es2022',
    // One stylesheet file (dist/assets/builder.css) instead of CSS injected by the script.
    cssCodeSplit: false,
    rollupOptions: {
      input: 'src/main.jsx',
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'assets/builder.js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'assets/builder.css';
          }
          return 'assets/[name][extname]';
        },
      }
    }
  }
})
