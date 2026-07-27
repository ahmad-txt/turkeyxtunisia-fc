/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.ea.com" },
      { protocol: "https", hostname: "**.easports.com" },
    ],
  },
};

module.exports = nextConfig;
