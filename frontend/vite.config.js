import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({

  // 🔌 Plugins
  plugins: [
    react()
  ],

  // 📦 Path Aliases
  resolve: {
    alias: {
      "@": path.resolve(
        __dirname,
        "./src"
      ),
    },
  },

  // 🧪 Development Server
  server: {
    port: 5173,
    host: "0.0.0.0",
    open: true,
  },

  // 👀 Preview Server
  preview: {
    port: 4173,
    host: "0.0.0.0",
    open: true,
  },

  // 🏗 Production Build
  build: {

    // Output folder
    outDir: "dist",

    // Disable source maps
    sourcemap: false,

    // Bigger apps optimization
    chunkSizeWarningLimit: 1600,

    rollupOptions: {

      output: {

        manualChunks: {

          react: [
            "react",
            "react-dom"
          ],

          router: [
            "react-router-dom"
          ],

          axios: [
            "axios"
          ],

        },

      },

    },

  },

});