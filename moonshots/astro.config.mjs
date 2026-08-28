import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// Static by default: Cloudflare Pages serves `dist/` at the edge
// with no server runtime. Client JS is limited to islands marked
// `client:load` (HUD counters + glossary search).
export default defineConfig({
  output: "static",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
