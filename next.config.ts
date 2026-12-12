import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/home-01", destination: "/", permanent: true },
      { source: "/our-service", destination: "/services", permanent: true },
      { source: "/category/laundry", destination: "/blog", permanent: true },
      {
        source: "/daily-wear-care1",
        destination: "/daily-wear-care",
        permanent: true,
      },
      {
        source: "/daily-wear-care2",
        destination: "/daily-wear-care",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
