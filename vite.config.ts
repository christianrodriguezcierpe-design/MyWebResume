import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";

// Client-side routes other than "/" (see App.tsx). GitHub Pages only serves
// files that exist, so opening /cover-letter directly would 404 without a copy
// of index.html at that path.
const SPA_ROUTES = ["cover-letter"];

// After the build, copy index.html to each route's folder (served with 200) and
// to 404.html (GitHub Pages' fallback, so any other path still loads the app
// and shows NotFound instead of GitHub's own error page).
const spaFallback = (): Plugin => ({
  name: "spa-fallback",
  apply: "build",
  closeBundle() {
    const outDir = path.resolve(__dirname, "dist");
    const html = fs.readFileSync(path.join(outDir, "index.html"));
    fs.writeFileSync(path.join(outDir, "404.html"), html);
    for (const route of SPA_ROUTES) {
      fs.mkdirSync(path.join(outDir, route), { recursive: true });
      fs.writeFileSync(path.join(outDir, route, "index.html"), html);
    }
  },
});

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const basePath =
  process.env.GITHUB_ACTIONS === "true" && repositoryName ? `/${repositoryName}/` : "/";

// https://vitejs.dev/config/
export default defineConfig({
  base: basePath,
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), spaFallback()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
