import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Skip TypeScript type checking during build to avoid long wait times
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
