/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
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
