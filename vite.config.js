import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Build seedha cloud server ke resources me jata hai; server wahin se serve karta hai.
// Dev me (npm run dev) /api aur /v1 cloud server (8090) par jate hain.
export default defineConfig({
  plugins: [react()],
  build: { outDir: "dist", emptyOutDir: true },
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
  },
});
