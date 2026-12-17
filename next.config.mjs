/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  // Netlify sets CONTEXT at build time.
  env: { CONTEXT: process.env.CONTEXT ?? "" },
};

export default nextConfig;
