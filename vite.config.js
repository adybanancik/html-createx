// vite.config.js
import { resolve } from "path";
import { defineConfig } from "vite";
import handlebars from "vite-plugin-handlebars";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, "index.html"),
        services: resolve(__dirname, "services.html"),
        about: resolve(__dirname, "about.html"),
      },
    },
  },
  resolve: {
    alias: {
      "@": resolve(__dirname),
    },
  },
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, "modules"),
    }),
  ],
});
