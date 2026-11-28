import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain website to /out that you can
// host for free on Netlify, Vercel or GitHub Pages. No server needed.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
