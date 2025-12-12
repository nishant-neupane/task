/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/products/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_URL}/products/:path*`,
      },
    ];
  },
  images: {
    domains: ["cdn.dummyjson.com"],
  },
};

export default nextConfig;
