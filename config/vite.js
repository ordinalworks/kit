// `vite` serves index.html; `vite build` writes the embed as main.js and main.css
export default {
  server: { fs: { allow: [".", "../../www/src/styles"] } },
  build: {
    // Older targets rewrite light-dark() into variables that break outside this stylesheet
    cssTarget: ["chrome123", "edge123", "firefox128", "safari17.5"],
    lib: {
      entry: "src/app/main.ts",
      formats: ["es"],
      fileName: () => "main.js",
      cssFileName: "main",
    },
    // Library mode keeps whitespace otherwise
    rolldownOptions: { output: { minify: true } },
  },
}
