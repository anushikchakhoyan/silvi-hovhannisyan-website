import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin(
  "./src/i18n/request.ts"
);

const repositoryName = "silvi-hovhannisyan-website";

const nextConfig: NextConfig = {
  output: "export",

  basePath:
    process.env.NODE_ENV === "production"
      ? `/${repositoryName}`
      : "",

  images: {
    unoptimized: true,
  },

  trailingSlash: true,
};

export default withNextIntl(nextConfig);