/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Netlify sets CONTEXT at build time.
  env: { CONTEXT: process.env.CONTEXT ?? "" },
};

export default nextConfig;
