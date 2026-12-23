/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/:path((?!\\.well-known/).*)",
        has: [{ type: "host", value: "trilolabs.com" }],
        destination: "https://www.trilolabs.com/:path",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

