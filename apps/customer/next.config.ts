import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
const isGitHubPagesBuild = process.env.GITHUB_PAGES === "true";

if (isGitHubPagesBuild && !process.env.PAGES_BASE_PATH) {
  throw new Error("PAGES_BASE_PATH is required for a GitHub Pages build.");
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["@food-platform/shared"],
  ...(isGitHubPagesBuild
    ? {
        output: "export" as const,
        basePath: process.env.PAGES_BASE_PATH,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default withNextIntl(nextConfig);
