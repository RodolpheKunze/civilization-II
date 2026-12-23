/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  // Self-contained server in .next/standalone, used by the Docker image
  output: 'standalone',
  devIndicators: false,
  compiler: {
    styledComponents: true,
  },
  // Don't generate AGENTS.md on `next dev` / `next build`
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};
