import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Páginas de teste que saíram do ar: links antigos levam à página inicial.
  async redirects() {
    return ["/mescla", "/poster", "/conversa", "/visita"].map((source) => ({
      source,
      destination: "/",
      permanent: false,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
