import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const replitDevDomain = process.env.REPLIT_DEV_DOMAIN;
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  allowedDevOrigins: replitDevDomain
    ? [replitDevDomain]
    : ["*.replit.dev"],
};

export default withNextIntl(nextConfig);
