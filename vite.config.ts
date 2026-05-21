import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import path from "path";

export default defineConfig(({ command }) => {
  return {
    plugins: [
      tailwindcss(),
      tsconfigPaths(),
      tanstackStart({
        server: { entry: "server" },
      }),
      react(),
      command === "build" ? cloudflare({ viteEnvironment: { name: "ssr" } }) : undefined,
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
