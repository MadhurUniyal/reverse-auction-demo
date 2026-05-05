/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: [
      'jiasottafrryqfnhzsdo.supabase.co',
      'images.unsplash.com',
      'plus.unsplash.com'
    ],
  },
  webpack: (config) => {
    config.module.exprContextCritical = false;
    return config;
  },
    productionBrowserSourceMaps: true,
}

export default nextConfig;
