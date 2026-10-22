/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ["page.js", "api.js"],
  async redirects() {
    return [
      { source: "/carte-menus", destination: "/menus", permanent: true },
      { source: "/boissons", destination: "/drinks", permanent: true },
    ];
  },
};

module.exports = nextConfig;
