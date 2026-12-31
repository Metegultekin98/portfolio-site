/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["local-origin.dev", "*.local-origin.dev", "192.168.0.15"],
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

module.exports = nextConfig;
