import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { fileURLToPath } from "node:url"

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        portfolio: fileURLToPath(new URL("./index.html", import.meta.url)),
        sockGoblin: fileURLToPath(new URL("./sock-goblin/index.html", import.meta.url)),
        sockWorkshop: fileURLToPath(new URL("./sock-goblin/workshop/index.html", import.meta.url)),
      },
    },
  },
  resolve: {
    // a few components were first written for Framer; this tiny file stands in for its library
    alias: { framer: fileURLToPath(new URL("./src/lib/framer-shim.js", import.meta.url)) },
  },
})
