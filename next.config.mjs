/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  // The site moved: send visitors and search engines to the new address.
  redirects: async () => [
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'portfolio-763t-eight.vercel.app' }],
      destination: 'https://harisgaba.vercel.app/:path*',
      permanent: true,
    },
  ],
}

export default nextConfig
