/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
  },
  reactStrictMode: true,
  // Ensure static assets caching is aggressive by default
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "Cache-Control", value: "public, max-age=60, s-maxage=60, stale-while-revalidate=300" }
      ]
    }
  ]
};
export default nextConfig;
