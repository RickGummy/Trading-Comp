import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Loads its own WebAssembly and data files, so it must not be bundled.
  serverExternalPackages: ["@electric-sql/pglite"],
  partialPrefetching: true,
  experimental: {
    serverActions: {
      // Room for a 5 MB résumé (the limit in src/content/application.ts) plus the rest of the form.
      bodySizeLimit: "6mb",
    },
  },
};

export default nextConfig;
