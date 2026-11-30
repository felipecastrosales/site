import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  // Images are resized once at build time (scripts/images.mjs), not by the
  // Worker on every request.
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
};

export default withNextIntl(nextConfig);
