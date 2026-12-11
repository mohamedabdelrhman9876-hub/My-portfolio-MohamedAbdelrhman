import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const pages = [
  "index",
  "about",
  "education",
  "skills",
  "portfolio",
  "blog",
  "contact",
  "login",
  "register",
  "dashboard"
];

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page, resolve(import.meta.dirname, `${page}.html`)])
      )
    }
  }
});
