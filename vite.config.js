import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],

  server: {
    host: "0.0.0.0",
    allowedHosts: [
      "semi-determining-anywhere-immediate.trycloudflare.com",
    ],
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/")
          ) {
            return "react-vendor";
          }

          if (id.includes("node_modules/framer-motion")) {
            return "motion-vendor";
          }

          if (id.includes("node_modules/gsap")) {
            return "gsap-vendor";
          }

          if (id.includes("node_modules/lucide-react")) {
            return "icons-vendor";
          }

          return undefined;
        },
      },
    },
  },
});