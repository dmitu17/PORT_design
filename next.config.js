/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.myportfolio.com',
      },
    ],
  },
};

module.exports = nextConfig;
