import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/portfolio/",   // ✅ MUST be repo name
  plugins: [react(), tailwindcss()],
});
