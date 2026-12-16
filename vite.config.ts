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
        name: "Ekasi Panel Beaters Services",
        short_name: "Ekasi",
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
  server: { host: "0.0.0.0", port: 5173 }
});