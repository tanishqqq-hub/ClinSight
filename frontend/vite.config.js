// vite.config.js

/**
 * Vite Configuration File
 * 
 * This configures how Vite builds and serves your application.
 * For our hospital risk prediction system, we use a simple configuration.
 * 
 * Learn more: https://vitejs.dev/config/
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Plugins extend Vite's functionality
  plugins: [
    react(), // Enables React Fast Refresh and JSX transformation
  ],
  
  // Development server configuration
  server: {
    port: 5173, // Default port (can change if needed)
    open: true, // Automatically open browser when starting dev server
    
    // CORS configuration for connecting to FastAPI backend
    proxy: {
      // If you want to proxy API requests through Vite (optional)
      // This can help avoid CORS issues during development
      // '/api': {
      //   target: 'http://127.0.0.1:8000',
      //   changeOrigin: true,
      //   rewrite: (path) => path.replace(/^\/api/, '')
      // }
    },
  },
  
  // Build configuration
  build: {
    outDir: 'dist', // Output directory for production build
    sourcemap: true, // Generate source maps for debugging
    
    // Chunk size warnings (helps keep bundle size small)
    chunkSizeWarningLimit: 1000,
  },
});