import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    // Remote image hosts used by the site (Cloudinary accounts + Unsplash).
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    // Keep published URLs working without redirecting retired stories to missing pages.
    return [
      { source: "/LandingPage", destination: "/en/brands", permanent: true },
      { source: "/LandingPage/Brands", destination: "/en/brands", permanent: true },
      { source: "/:locale(en|el|ru)/journal/why-phos-ptics", destination: "/:locale/journal/why-phos-optics", permanent: true },
      { source: "/journal/why-phos-ptics", destination: "/en/journal/why-phos-optics", permanent: true },
      { source: "/Articles/why-phos-ptics", destination: "/en/journal/why-phos-optics", permanent: true },
      { source: "/why-phos-optics-gr", destination: "/el/journal/why-phos-optics", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
