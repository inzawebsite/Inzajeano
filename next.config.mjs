/** @type {import('next').NextConfig} */
const nextConfig = {
  // Netlify sets CONTEXT at build time. Keep it available on server-rendered routes.
  env: { CONTEXT: process.env.CONTEXT ?? "" },
  async redirects() {
    return [
      { source: "/-overview", destination: "/", statusCode: 301 },
      { source: "/admin", destination: "https://inza.sanity.studio/", statusCode: 301 },
      { source: "/journel", destination: "/journal", statusCode: 301 },
    ];
  },
};

export default nextConfig;
