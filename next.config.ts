import type {NextConfig} from 'next';

// Set by the GitHub Pages deploy workflow for project sites (served under
// /<repo-name>/); empty for local dev and for <owner>.github.io repos.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  output: 'export',
  basePath,
  images: {
    // GitHub Pages has no image-optimization server to hit.
    unoptimized: true,
  },
};

export default nextConfig;
