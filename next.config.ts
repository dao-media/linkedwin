import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const nextConfig: NextConfig = {
  // Unset for a normal install; the demo sandbox is served from a sub-path.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  allowedDevOrigins: ["192.168.4.29", "127.0.0.1"],
  serverExternalPackages: ["@libsql/client", "libsql", "playwright"],
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
};

export default nextConfig;
