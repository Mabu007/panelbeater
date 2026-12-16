import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg"],
      manifest: {
        name: "Ekasi Panelbeaters",
        short_name: "Ekasi Panelbeaters",
        description: "Your vehicle support membership, in your pocket.",
        theme_color: "#08090D",
        background_color: "#08090D",
        display: "standalone",
        orientation: "portrait",
        scope: "/",
        start_url: "/app",
        id: "/",
        display_override: ["standalone", "minimal-ui"],
        icons: [
          { src: "/icon.svg", sizes: "192x192", type: "image/svg+xml", purpose: "any maskable" },
          { src: "/icon.svg", sizes: "512x512", type: "image/svg+xml", purpose: "any maskable" }
        ]
      },
      workbox: {
        navigateFallbackDenylist: [/^\/api\//],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/res\.cloudinary\.com\/dlguuk8lt\/image\/upload\/.*/i,
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "ekasi-cloudinary-images",
              cacheableResponse: { statuses: [0, 200] },
              expiration: { maxEntries: 24, maxAgeSeconds: 60 * 60 * 24 * 45 }
            }
          },
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts",
              expiration: { maxEntries: 12, maxAgeSeconds: 60 * 60 * 24 * 365 }
            }
          }
        ]
      }
    })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("/node_modules/")) return;
          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(id)) return "react-vendor";
          if (/\/node_modules\/(react-router|react-router-dom|history)\//.test(id)) return "router-vendor";
          if (id.includes("/node_modules/@ionic/core/")) return "ionic-core";
          if (id.includes("/node_modules/@ionic/react/")) return "ionic-react";
          if (id.includes("/node_modules/ionicons/")) return "ionicons-vendor";
          if (/\/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(id)) return "motion-vendor";
          if (id.includes("/node_modules/lucide-react/")) return "icons-vendor";
        }
      }
    }
  },
  server: { host: "0.0.0.0", port: 5173 }
});