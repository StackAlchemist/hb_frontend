import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr({
      svgoConfig: {
        plugins: [
          {
            name: "removeAttrs",
            params: { attrs: "(fill|stroke)" },
          },
        ],
      },
    }),
    tailwindcss(),
  ],
});
