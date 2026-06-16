import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['@taskforge/shared', 'frosted-ui'],
}

export default nextConfig
