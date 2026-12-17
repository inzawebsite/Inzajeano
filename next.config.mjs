/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/-overview", destination: "/", statusCode: 301 },
      { source: "/admin", destination: "https://inza.sanity.studio/", statusCode: 301 },
      { source: "/journel", destination: "/journal", statusCode: 301 },
    ];
  },
};

export default nextConfig;
