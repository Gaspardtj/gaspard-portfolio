import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// `vite build --mode pages` builds for GitHub Pages, which serves the site
// from https://gaspardtj.github.io/gaspard-portfolio/.
export default defineConfig(({ mode }) => ({
  base: mode === "pages" ? "/gaspard-portfolio/" : "/",
  plugins: [react(), tailwindcss()],
}));
