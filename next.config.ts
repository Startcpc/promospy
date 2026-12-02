import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  devIndicators: false,
  output: "standalone",
  outputFileTracingRoot: process.cwd(),
  serverExternalPackages: ["cheerio", "undici", "playwright"],
  reactStrictMode: true,
};

export default nextConfig;
