/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Local assets live under /public; no remote domains required.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
