import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ting-chen.me",
  base: "/blog",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
});
