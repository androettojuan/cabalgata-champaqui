import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base relativo: el build funciona en cualquier subcarpeta o dominio.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  server: { port: 5180 },
});
