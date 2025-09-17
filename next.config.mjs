/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["react-slick"],
  images: {
    remotePatterns: [new URL("https://cdn.dummyjson.com/**")],
  },
};

export default nextConfig;
