import { defineConfig } from "vite"

export default defineConfig({
  root: "playground",
  server: { fs: { allow: [".", "../www/src/styles"] } },
})
