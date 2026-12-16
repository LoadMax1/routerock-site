import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://routerockhub.com",
  trailingSlash: "ignore",
  compressHTML: true,
  build: {
    format: "preserve",
    inlineStylesheets: "auto",
  },
});
