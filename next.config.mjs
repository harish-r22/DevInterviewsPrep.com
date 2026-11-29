/** @type {import('next').NextConfig} */
// BASE_PATH lets the site live under a sub-path, e.g. "/devinterviewsprep" on GitHub Pages.
// Leave it empty when using a custom domain (DevInterviewsPrep.com) or Vercel/Cloudflare.
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
