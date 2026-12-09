import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/a_little_too_early/",
  plugins: [react(), tailwindcss()],
});
